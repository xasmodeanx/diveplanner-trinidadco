// Local illustration in grid feet. Only place names, lake elevation and the
// optional Free Swim camera enter the drawing. No access to invitation fields.
globalThis.CoveAtlas = (() => {
  const tours = [
    ['inlet', 'bluff', 'inlet'],
    ['inlet', 'rocks', 'wall', 'snag', 'wall', 'inlet'],
    ['inlet', 'bluff', 'wall', 'inlet'],
    ['inlet', 'rocks', 'inlet'],
    ['parking', 'inlet', 'bluff', 'parking'],
  ];
  const labels = {
    parking: 'Lake pin',
    inlet: 'Shore',
    bluff: 'Point',
    rocks: 'Rocks',
    wall: 'Shale shelf',
    snag: 'Tree',
  };
  const questions = {
    parking: 'Where is the pin in relation to the water?',
    inlet: 'How does the waterline compare with the lake pin?',
    bluff: 'Can you spot the point east of the pin?',
    rocks: 'Which shadows would make you stop for a closer look?',
    wall: 'Where do the layers of rock dip into the water?',
    snag: 'Can you spot the fork in the illustrated tree in Explore?',
  };
  // Return a new sequence. Only allow the fixed site objectives.
  function sequence(goal) {
    return [...(tours[Outing.goals.indexOf(goal)] || tours[0])];
  }
  function projection(wide, north) {
    const [cx, cz, span] = wide ? [0, -369, 1750] : [0, -435, 1610];
    const scale = 720 / span,
      c = Math.cos(north),
      s = Math.sin(north);
    return {
      point({ x, z }) {
        return [360 + ((x - cx) * c + (z - cz) * s) * scale, 288 + ((z - cz) * c - (x - cx) * s) * scale];
      },
      local(u, v) {
        return [cx + ((u - 360) * c - (v - 288) * s) / scale, cz + ((v - 288) * c + (u - 360) * s) / scale];
      },
    };
  }
  let grid, basin;
  const rasters = new Map();
  function ready() {
    // A tour or a unit change can ask for a map before the scene starts.
    if (!Site.matchesTerrain(globalThis.readTrinidadTerrain, globalThis.TrinidadGeography))
      throw Error('Missing or outdated relief');
    if (!grid) grid = readTrinidadTerrain(TrinidadGrid);
    // The full frame extends outside the fine tile. Never cache a map
    // made with its clamped edge while waiting for the wider basin.
    if (!basin) basin = readTrinidadBasin(TrinidadBasin, grid);
    return grid;
  }
  // Cache elevations in the two fixed frames. Recolor from the selected
  // level each time. Thin contour bands are for reading the slope.
  function relief(ctx, view, wide, elevation, compare) {
    const w = 360,
      h = 288;
    if (!rasters.has(wide)) {
      const z = new Float32Array(w * h);
      for (let i = 0; i < z.length; i++)
        z[i] = basin.surface(...view.local(2 * (i % w) + 1, 2 * Math.floor(i / w) + 1)) + Site.level.origin;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const paint = canvas.getContext('2d');
      rasters.set(wide, { z, canvas, paint, img: paint.createImageData(w, h) });
    }
    const { z, canvas, paint, img } = rasters.get(wide);
    const ref = Site.level.reference;
    for (let j = 0; j < z.length; j++) {
      const a = z[j],
        left = z[j % w ? j - 1 : j],
        up = z[j >= w ? j - w : j],
        d = elevation - a;
      const slope = Math.max(-32, Math.min(35, 13 * (left + up - 2 * a)));
      const rim = left > elevation != a > elevation || up > elevation != a > elevation;
      const old = compare && (left > ref != a > ref || up > ref != a > ref);
      const line = Math.floor(a / 5) !== Math.floor(left / 5) || Math.floor(a / 5) !== Math.floor(up / 5);
      const v = Math.min(1, Math.abs(d) / 58),
        i = j * 4;
      // Give the comparison shoreline a dark edge against pale sand and shallow water.
      const edge = compare && !rim && !old && (
        (j % w < w - 1 && (z[j + 1] > elevation) !== (a > elevation)) ||
        (j < z.length - w && (z[j + w] > elevation) !== (a > elevation))
      );
      const light = edge ? -113 : slope + (line ? (d > 0 ? 14 : -10) : 0);
      img.data[i] = rim ? 227 : old ? 255 : d > 0 ? 25 - 20 * v + light : 231 - 125 * v + light;
      img.data[i + 1] = rim ? 255 : old ? 168 : d > 0 ? 176 - 118 * v + light : 207 - 80 * v + light;
      img.data[i + 2] = rim ? 236 : old ? 54 : d > 0 ? 176 - 95 * v + light : 145 - 53 * v + light;
      img.data[i + 3] = 255;
    }
    paint.putImageData(img, 0, 0);
    ctx.drawImage(canvas, 0, 0, 720, 576);
  }
  // JB-079. Turn the same relief north-right for the replay track. A third
  // cache key keeps this projection independent of both pocket maps.
  function replayRelief(canvas) {
    ready();
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.translate(0, -128);
    relief(
      ctx,
      { local: (x, y) => Site.replay.local(x, y - 128) },
      'replay',
      Site.level.reference,
      false,
    );
    ctx.restore();
  }
  function draw(
    canvas,
    elevation,
    { focus = 'inlet', wide = false, camera = null, compare = false, places = [] } = {},
  ) {
    if (!Number.isFinite(elevation) || elevation < Site.level.min || elevation > Site.level.max)
      throw Error('Invalid lake level');
    const geo = TrinidadGeography,
      marks = geo.landmarks(ready(), Site, elevation);
    const view = projection(wide, geo.north),
      pt = view.point;
    canvas.width = 720;
    canvas.height = 576;
    const ctx = canvas.getContext('2d');
    relief(ctx, view, wide, elevation, compare);
    const dark = '#092535',
      white = '#fff9e7',
      gold = '#ffcf62';
    ctx.lineCap = ctx.lineJoin = 'round';
    function path(points, width, color) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      points.forEach((p) => ctx.lineTo(...p));
      ctx.stroke();
    }
    function dot(x, y, r, color) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (wide) {
      path(geo.road.map(pt), 10, '#685749');
      path(geo.road.map(pt), 4, '#fff2b4');
      geo.paths.forEach((trace) => path(trace.map(pt), 3, '#fff2b4'));
    }
    function tag(name, x, y, active) {
      ctx.font = 'bold 31px system-ui';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const len = ctx.measureText(name).width + 28;
      x = Math.max(6 + len / 2, Math.min(714 - len / 2, x));
      y = Math.max(30, Math.min(546, y));
      ctx.fillStyle = active ? gold : dark;
      ctx.beginPath();
      ctx.roundRect(x - len / 2, y - 24, len, 48, 15);
      ctx.fill();
      ctx.fillStyle = active ? dark : white;
      ctx.fillText(name, x, y + 1);
    }
    const trackShore = compare && wide;
    for (const id of new Set(places)) {
      const [x, y] = pt(marks[id]),
        active = id === focus;
      // The waterline moves from west of the pin to the road on its east.
      // In the level comparison keep Shore to the left and give Point and
      // Lake pin separate rows on the right, with a line to each mark.
      const [a, b] = {
        parking: trackShore ? [143, 8] : [42, 65],
        inlet: trackShore ? [-110, 0] : [-110, -28],
        bluff: trackShore ? [100, -24] : [95, -17],
        wall: [131, 10],
        rocks: [-97, -28],
        snag: [-90, 6],
      }[id];
      if (trackShore && id !== 'snag') {
        const leader = [[x, y], [x + a, y + b]];
        path(leader, 6, dark);
        path(leader, 2, active ? gold : white);
      }
      if (active) dot(x, y, 17, gold);
      dot(x, y, active ? 14 : 12, dark);
      dot(x, y, 8, active ? gold : white);
      tag(labels[id], x + a, y + b, active);
    }
    if (camera) {
      const [x, y] = pt(camera);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(camera.yaw - geo.north);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 104, -Math.PI / 2 - camera.half, -Math.PI / 2 + camera.half);
      ctx.closePath();
      ctx.fillStyle = '#fff4a28c';
      ctx.fill();
      const arrow = [
        [0, -25],
        [16, 17],
        [0, 10],
        [-16, 17],
        [0, -25],
      ];
      path(arrow, 9, dark);
      ctx.fillStyle = gold;
      ctx.fill();
      ctx.restore();
    }
    dot(669, 49, 37, dark);
    ctx.fillStyle = white;
    ctx.font = 'bold 26px system-ui';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('N', 669, 62);
    path(
      [
        [658, 42],
        [669, 27],
        [680, 42],
      ],
      5,
      white,
    );
    const names = [...new Set(places)].map((k) => labels[k]).join(', ');
    canvas.setAttribute('role', 'img');
    canvas.setAttribute(
      'aria-label',
      'North up · ' +
        names +
        (focus ? ' · Highlighted: ' + labels[focus] : '') +
        (camera ? ' · Your view points ' + camera.bearing : ''),
    );
  }
  // One synchronous drawing per step. Detaching a card removes all its
  // children and handlers. An absent canvas or relief leaves text controls.
  function tour(host, goal, elevation, start = 0, onPlace, metric = CoveSettings.metric) {
    host.replaceChildren();
    const steps = sequence(goal);
    let page = Math.max(0, Math.min(start, steps.length - 1));
    const add = (tag, text, cls = '') => {
      const n = document.createElement(tag);
      n.textContent = text;
      n.className = cls;
      host.append(n);
      return n;
    };
    const title = add('strong', '', 'atlas-title'),
      map = add('canvas', ''),
      note = add('p', '', 'fine'),
      question = add('p', '', 'atlas-prompt');
    title.setAttribute('aria-live', 'polite');
    const bar = add('div', '', 'atlas-bar');
    function button(name, delta) {
      const b = document.createElement('button');
      b.className = 'outline';
      b.textContent = name;
      b.type = 'button';
      b.onclick = () => {
        page = (page + steps.length + delta) % steps.length;
        onPlace?.(page);
        paint();
      };
      bar.append(b);
    }
    button('‹ Previous place', -1);
    button('Next place ›', 1);
    function paint() {
      const focus = steps[page],
        returning = page === steps.length - 1;
      title.textContent =
        page + 1 + ' / ' + steps.length + ' · ' + (returning ? 'Back to ' : '') + labels[focus];
      question.textContent = returning ? 'How will the group know everyone is back?' : questions[focus];
      try {
        // Keep the return and the outbound stop legible even for duplicate locations.
        const places = ['parking', 'inlet', 'bluff', ...steps];
        draw(map, elevation, { focus, wide: true, places });
        map.hidden = false;
        note.textContent = 'Illustrated route · Lake elevation ' + CoveSettings.length(elevation, 2, metric()) + ' NGVD 29';
      } catch {
        map.hidden = true;
        note.textContent = 'Example · Map unavailable';
      }
    }
    paint();
    return paint;
  }
  function destination(goal) {
    const stop = ['inlet', 'snag', 'wall', 'rocks', 'inlet'][Outing.goals.indexOf(goal)];
    return Math.max(0, sequence(goal).indexOf(stop));
  }
  return { terrainEdition: 4, sequence, destination, projection, replayRelief, draw, tour, ready };
})();
