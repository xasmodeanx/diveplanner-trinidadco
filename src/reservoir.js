// JB-206, JB-021. Orient on registered aerials. No dive model, GPS,
// measurements or organizer fields enter this view. See docs/TERRAIN.md.
globalThis.TrinidadMap = (() => {
  'use strict';
  const width = 3840, height = 2048;
  const radius = 6378137, radians = Math.PI / 180;
  // USDA acquisition date, USGS elevation (ft NGVD 29), estimate flag,
  // then USACE area in acres from the table effective November 2019.
  const dates = {
    2013: ['July 18, 2013', 6164.29, true, 426],
    2019: ['Sept 21, 2019', 6182.87, false, 694],
    2023: ['Sept 20, 2023', 6179.62, false, 670],
  };
  const overview = {
    title: 'From river to dam',
    text: 'The Purgatoire River enters from the west. Find the dam at the east end, then switch years to see the shoreline move.',
  };
  // EPSG:3857 image edge coordinates. North up, 2 projected metres per
  // source pixel. The supplied group pin is the only precise location.
  function project(latitude, longitude) {
    if (![latitude, longitude].every(Number.isFinite) || Math.abs(latitude) >= 85)
      throw RangeError('Invalid position');
    const x = (radius * longitude * radians + 11644800) / 2;
    const y = (4460576 - radius * Math.asinh(Math.tan(latitude * radians))) / 2;
    if (x < 0 || x > width || y < 0 || y > height) throw RangeError('Outside the lake photographs');
    return { x, y };
  }
  function places(pin) {
    return [
      { id: 'south', name: 'South Shore', ...pin, span: 755, title: 'South Shore · Dive pin',
        text: 'Water can cover the pin. Confirm parking and entry on site. Check your plan for the meeting place.' },
      { id: 'north', name: 'North shore', x: 2050, y: 640, span: 1170, title: 'Carpios Ridge',
        text: 'The loops on this wooded ridge are the campground. The visitor center is on this side of the lake, across from the South Shore pin.' },
      { id: 'dam', name: 'Dam', x: 3008, y: 704, span: 1130, title: 'Trinidad Dam',
        text: 'Stay clear of outlets and restricted areas. This marker shows the dam embankment at the eastern end of the lake.' },
      { id: 'west', name: 'West end', x: 555, y: 1515, span: 1260, title: 'Purgatoire River',
        text: 'Trace the river through the flats at the west end. In 2013 the water was lower. Look for the channel winding across the exposed flats.' },
      { id: 'levsa', name: 'Levsa Cove', x: 1635, y: 830, span: 865, title: 'Levsa Cove',
        text: 'This inlet cuts into the north bank west of Carpios Ridge. Compare the exposed cove floor in 2013 with the water in 2019.' },
      { id: 'carpios', name: 'Carpios Cove', x: 2490, y: 578, span: 840, title: 'Carpios Cove',
        text: 'Between the campground and the ramp, a narrow arm reaches north. Look for its bends as you switch years.' },
      { id: 'ramp', name: 'Boat ramp', x: 2711, y: 655, span: 710, title: 'North shore · boat ramp',
        text: 'Keep dives away from the launch, public docks and designated moorings. The ramp is west of the dam.' },
    ];
  }

  const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
  const tilt = 55 * radians;
  // Orthographic frame shared by the DOM photo, terrain, markers and gestures.
  // Gesture anchors use the horizontal plane, never the lakebed.
  function frame(w, h, state) {
    const a = state.yaw * radians;
    const c = Math.cos(a), s = Math.sin(a);
    const pitch = state.raised ? tilt : 0;
    const k = Math.cos(pitch), v = Math.sin(pitch);
    const metres = 2 * Math.cos(Math.atan(Math.sinh((4460576 - 2 * state.y) / radius)));
    const fit = Math.min(w / 3240, h / 1700);
    const scale = fit * state.zoom;
    function screen(x, y, up = 0) {
      const dx = x - state.x, dy = y - state.y;
      return [w / 2 + scale * (c * dx + s * dy),
        h / 2 + scale * ((-s * dx + c * dy) * k - up * v)];
    }
    function offset(dx, dy) {
      return [(c * dx - s * dy / k) / scale, (s * dx + c * dy / k) / scale];
    }
    return { w, h, c, s, k, v, metres, fit, scale, screen, offset };
  }

  // The optional 3D backdrop uses public USGS dry-land relief. No depth
  // layer is present. Decode only a complete, matching 481 x 257 grid.
  function readLand(encoded) {
    if (typeof encoded !== 'string' || encoded.length !== 4 * Math.ceil(481 * 257 / 3))
      throw Error('Invalid land surface');
    const bytes = Uint8Array.from(atob(encoded), c => c.charCodeAt(0));
    let hash = 2166136261;
    for (const value of bytes) hash = Math.imul(hash ^ value, 16777619) >>> 0;
    if (bytes.length !== 481 * 257 || hash !== 0xc016fc55) throw Error('Unexpected land surface');
    // Twice the relief, relative to the flat water in the source DEM.
    return Float32Array.from(bytes, m => (m - 48) / Math.cos(37.14 * radians));
  }

  // Cache only a decoded, verified grid. A broken download can be retried
  // and a script that completes late cannot invalidate a working renderer.
  let verifiedLand;
  let landAttempt = 0;
  function landscape(THREE, z, lost) {
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    // The 481 × 257 mesh needs 32-bit element indices. Without them
    // some WebGL 1 drivers silently leave a blank canvas over the photo.
    if (!renderer.capabilities.isWebGL2 && !renderer.extensions.has('OES_element_index_uint')) {
      renderer.dispose();
      renderer.forceContextLoss();
      throw Error('Missing WebGL extension OES_element_index_uint');
    }
    const canvas = renderer.domElement;
    canvas.addEventListener('webglcontextlost', lost, { once: true });
    renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 16000);
    const scene = new THREE.Scene();
    const mesh = new THREE.PlaneGeometry(width, height, 480, 256);
    mesh.rotateX(-Math.PI / 2).translate(width / 2, 0, height / 2);
    z.forEach((value, i) => mesh.attributes.position.setY(i, value));
    mesh.computeVertexNormals();
    const material = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
    const sun = new THREE.DirectionalLight(0xfff9ec, .62);
    sun.position.set(-1, 1, -.6);
    scene.add(new THREE.Mesh(mesh, material), new THREE.AmbientLight(0xffffff, .6), sun);
    return {
      canvas,
      // The two triangles in each 8-pixel square use the NE–SW diagonal.
      above({ x, y }) {
        const i = Math.min(479, Math.floor(x / 8)), j = Math.min(255, Math.floor(y / 8));
        const u = x / 8 - i, v = y / 8 - j, n = j * 481 + i;
        return u + v <= 1
          ? (1 - u - v) * z[n] + u * z[n + 1] + v * z[n + 481]
          : (u + v - 1) * z[n + 482] + (1 - u) * z[n + 481] + (1 - v) * z[n + 1];
      },
      releasePhoto() {
        material.map?.dispose();
        material.map = null;
      },
      draw(image, state, f) {
        if (material.map?.image !== image) {
          material.map?.dispose();
          material.map = new THREE.Texture(image);
          material.map.needsUpdate = material.needsUpdate = true;
        }
        const { w, h, c, s, k, v, scale } = f;
        if (canvas.clientWidth !== w || canvas.clientHeight !== h) renderer.setSize(w, h);
        const dx = w / (2 * scale), dy = h / (2 * scale);
        Object.assign(camera, { left: -dx, right: dx, top: dy, bottom: -dy });
        camera.position.set(state.x - 6000 * s * v, 6000 * k, state.y + 6000 * c * v);
        camera.up.set(s * k, v, -c * k);
        camera.lookAt(state.x, 0, state.y);
        camera.updateProjectionMatrix();
        renderer.render(scene, camera);
      },
      dispose() {
        canvas.removeEventListener('webglcontextlost', lost);
        canvas.remove();
        mesh.dispose();
        material.map?.dispose();
        material.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
      },
    };
  }

  // JB-206. Each open owns its gestures, renderer and request sequence.
  // The last successful photo remains labeled until its replacement decodes.
  function mount({ $, script, signal, metric, latitude, longitude }) {
    const sites = places(project(latitude, longitude));
    const pane = $('lake-window'), surface = $('lake-image'), marks = $('lake-marks');
    const list = $('lake-sites'), datesRow = $('lake-years'), box = $('lake-view');
    const state = { x: 1870, y: 1024, yaw: 0, zoom: 1, raised: false };
    const buttons = new Map(), markers = new Map();
    const fingers = new Map();
    const live = () => !signal.aborted && box.open;
    const on = (node, event, fn) => node.addEventListener(event, fn, { signal });
    const press = (id, fn) => on($(id), 'click', fn);
    const frameNow = () => frame(pane.clientWidth, pane.clientHeight, state);
    let selected = null, image, model, active, request = 0, tiltRequest = 0, animation;
    let timer, reliefTimer, pendingYear, tap;
    const status = $('lake-notice'), retry = $('lake-retry');
    const panel = box.querySelector('.lake-story');
    const landNote = $('lake-land-note');
    const areaList = $('lake-areas');
    const maxArea = Math.max(...Object.values(dates).map(row => row[3]));
    for (const [year, row] of Object.entries(dates)) {
      const acres = row[3];
      const item = document.createElement('li');
      item.dataset.year = year;
      const bar = document.createElement('i');
      bar.style.width = 100 * acres / maxArea + '%';
      const amount = document.createElement('span');
      amount.textContent = metric ? Math.round(acres * .40468564224) + ' ha' : acres + ' acres';
      item.append(year, bar, amount);
      areaList.append(item);
    }
    $('lake-coverage').hidden = false;
    $('lake-labels').setAttribute('aria-pressed', 'true');
    const defaultText = $('lake-place').cloneNode(true);
    panel.scrollTop = 0;
    $('lake-info').open = false;
    const visible = ['lake-tools', 'lake-north', 'lake-zoom', 'lake-scale'];
    function notice(text, action) {
      status.hidden = !text;
      status.classList.toggle('over-photo', !!image);
      $('lake-message').textContent = text;
      retry.hidden = !action;
      retry.onclick = action || null;
    }
    function card(site) {
      selected = site;
      for (const [id, button] of buttons) button.setAttribute('aria-pressed', id === site?.id);
      const area = $('lake-place');
      area.querySelector('h3').textContent = (site || overview).title;
      area.querySelector('p').textContent = (site || overview).text;
    }

    // Place names always have an equivalent button in the list. Hide a
    // duplicate on the image when its name or anchor would be obscured.
    function layOut(f) {
      if (marks.hidden) return;
      const host = pane.getBoundingClientRect();
      const obstacles = ['lake-tools','lake-north','lake-zoom','lake-rotate','lake-scale','lake-notice']
        .map($).filter(node => !node.hidden).map(node => node.getBoundingClientRect());
      const order = selected ? [selected, ...sites.filter(p => p !== selected)] : sites;
      for (const site of order) {
        const button = markers.get(site.id);
        const [x, y] = f.screen(site.x, site.y, state.raised ? model.above(site) : 0);
        button.style.visibility = 'hidden';
        if (x < 5 || x > f.w - 5 || y < 5 || y > f.h - 5) continue;
        const w = button.offsetWidth, h = button.offsetHeight;
        const left = clamp(x - w / 2, 5, f.w - w - 5);
        for (const below of [site.id === 'south' || site.id === 'west', !(site.id === 'south' || site.id === 'west')]) {
          const top = below ? y + 10 : y - h - 10;
          if (top < 3 || top + h + 3 > f.h || w > f.w - 10) continue;
          const area = { left: host.left + left, right: host.left + left + w,
            top: host.top + Math.min(top, y - 5), bottom: host.top + Math.max(top + h, y + 5) };
          if (obstacles.some(b => b.left < area.right + 5 && b.right + 5 > area.left &&
            b.top < area.bottom + 4 && b.bottom + 4 > area.top)) continue;
          button.style.left = left + 'px';
          button.style.top = top + 'px';
          button.style.setProperty('--anchor', x - left + 'px');
          button.classList.toggle('below', below);
          button.classList.toggle('chosen', selected === site);
          button.style.visibility = '';
          obstacles.push(area);
          break;
        }
      }
    }
    function paint() {
      animation = 0;
      if (!live() || !image || !pane.clientWidth || !pane.clientHeight) return;
      const f = frameNow();
      if (state.raised) {
        try { model.draw(image, state, f); }
        catch { return flat('3D land is unavailable. The aerial is still open.'); }
      } else {
        const [x, y] = f.screen(0, 0);
        image.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + f.scale + ')';
      }
      image.hidden = state.raised;
      if (model) model.canvas.hidden = !state.raised;
      const north = Math.atan2(-f.s, f.c * f.k);
      $('lake-north').firstElementChild.style.transform = 'rotate(' + north + 'rad)';
      $('lake-tilt').setAttribute('aria-pressed', state.raised);
      $('lake-rotate').hidden = !state.raised;
      $('lake-relief-note').hidden = !state.raised;
      $('lake-flat-note').hidden = state.raised;
      if (selected) {
        const [x, y] = f.screen(selected.x, selected.y, state.raised ? model.above(selected) : 0);
        if (x < 0 || y < 0 || x >= f.w || y >= f.h) card(null);
      }
      const perPixel = f.metres / f.scale / (metric ? 1 : .3048);
      const step = [10,20,50,100,200,500,1000,2000,5000,10000].filter(n => n / perPixel <= Math.min(108, f.w * .28)).at(-1) || 10;
      $('lake-scale').textContent = step + (metric ? ' m' : ' ft');
      $('lake-scale').style.width = step / perPixel + 'px';
      $('lake-out').disabled = state.zoom <= 1;
      $('lake-in').disabled = state.zoom >= 18;
      layOut(f);
    }
    function repaint() {
      if (live() && !animation) animation = requestAnimationFrame(paint);
    }
    function flat(reason = '') {
      tiltRequest++;
      clearTimeout(reliefTimer);
      state.raised = false;
      state.yaw = 0;
      $('lake-tilt').disabled = !!pendingYear;
      landNote.hidden = !reason;
      landNote.textContent = reason;
      if (reason) {
        model?.dispose();
        model = null;
        panel.scrollTop = 0;
      }
      repaint();
    }
    async function tiltView() {
      if (state.raised) return flat();
      const id = ++tiltRequest;
      const message = '3D land couldn’t open. Explore the photo or select 3D land to retry.';
      landNote.hidden = false;
      landNote.textContent = 'Loading 3D land…';
      $('lake-tilt').disabled = true;
      try {
        if (!globalThis.THREE) throw Error('No WebGL');
        if (!verifiedLand) {
          reliefTimer = setTimeout(() => { if (live() && id === tiltRequest) flat(message); }, 16000);
          const attempt = landAttempt++;
          await script('src/relief.js?v=Trinidad3' + (attempt ? '&retry=' + attempt : ''));
          if (!live() || id !== tiltRequest) return;
          verifiedLand = readLand(globalThis.TrinidadRelief);
        }
        clearTimeout(reliefTimer);
        if (!model) {
          model = landscape(THREE, verifiedLand, () => { if (live()) flat(message); });
          surface.append(model.canvas);
        }
        state.raised = true;
        $('lake-tilt').disabled = false;
        landNote.hidden = true;
        repaint();
      } catch {
        if (live() && id === tiltRequest) flat(message);
      }
    }
    function fit() {
      flat();
      panel.scrollTop = 0;
      Object.assign(state, { x: 1870, y: 1024, zoom: 1 });
      card(null);
      repaint();
    }
    // On a short screen the list can fill the pane. Bring the selected
    // description into view, keeping focus in the pane when the list scrolls.
    function revealCard() {
      const detail = $('lake-place');
      const cardBox = detail.getBoundingClientRect(), parent = panel.getBoundingClientRect();
      const y = Math.max(0, panel.scrollTop + cardBox.top - parent.top - 8);
      const bottom = panel.scrollTop + cardBox.bottom - parent.bottom + 8;
      panel.scrollTop = Math.max(0, Math.min(y, bottom));
      if (panel.scrollTop && list.contains(document.activeElement)
          && document.activeElement.getBoundingClientRect().top < parent.top)
        detail.focus({ preventScroll: true });
    }
    function visit(site) {
      const { w, h, fit } = frameNow();
      state.x = site.x;
      state.y = site.y;
      state.zoom = clamp(Math.min(w, h * 1.4) / (fit * site.span), 1.7, 10);
      card(site);
      revealCard();
      repaint();
    }
    press('lake-fit', fit);
    press('lake-labels', () => {
      marks.hidden = !marks.hidden;
      $('lake-labels').setAttribute('aria-pressed', !marks.hidden);
      repaint();
    });
    press('lake-tilt', tiltView);
    press('lake-north', () => { state.yaw = 0; repaint(); });
    press('lake-left', () => { state.yaw = (state.yaw + 315) % 360; repaint(); });
    press('lake-right', () => { state.yaw = (state.yaw + 45) % 360; repaint(); });
    for (const site of sites) {
      function control(parent, marker) {
        const element = document.createElement('button');
        element.type = 'button';
        element.dataset.site = site.id;
        element.textContent = site.name;
        if (marker) element.tabIndex = -1;
        on(element, 'click', () => visit(site));
        parent.append(element);
        return element;
      }
      buttons.set(site.id, control(list, false));
      markers.set(site.id, control(marks, true));
    }
    card(null);

    // Use the same inverse transform for pointer drags, pinch, scroll wheel
    // and keys. Anchor the old midpoint under the new one while zooming.
    function move(factor, from = [0, 0], to = from) {
      const old = frameNow().offset(...from);
      state.zoom = clamp(state.zoom * factor, 1, 18);
      const next = frameNow().offset(...to);
      state.x = clamp(state.x + old[0] - next[0], 0, width);
      state.y = clamp(state.y + old[1] - next[1], 0, height);
      repaint();
    }
    function point(e) {
      const area = pane.getBoundingClientRect();
      return [e.clientX - area.left - area.width / 2, e.clientY - area.top - area.height / 2];
    }
    function gesture() {
      const [a, b = a] = fingers.values();
      return { center: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
        span: Math.max(10, Math.hypot(b[0] - a[0], b[1] - a[1])) };
    }
    on(pane, 'pointerdown', e => {
      if (!image || e.button !== 0 || e.target.closest('button') || fingers.size >= 2) return;
      pane.setPointerCapture(e.pointerId);
      tap = fingers.size ? null : point(e);
      fingers.set(e.pointerId, point(e));
    });
    on(pane, 'pointermove', e => {
      if (!fingers.has(e.pointerId)) return;
      const here = point(e);
      if (tap && Math.hypot(tap[0] - here[0], tap[1] - here[1]) > 5) tap = null;
      const before = gesture();
      fingers.set(e.pointerId, here);
      const after = gesture();
      move(after.span / before.span, before.center, after.center);
    });
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      on(pane, event, e => {
        if (!fingers.delete(e.pointerId)) return;
        if (event === 'pointerup' && tap) move(1, point(e), [0, 0]);
        tap = null;
      });
    }
    on(window, 'blur', () => { tap = null; fingers.clear(); });
    on(pane, 'wheel', e => {
      if (!image || e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      move(Math.exp(-clamp(e.deltaY * (e.deltaMode ? 16 : 1), -250, 250) * .003), point(e));
    });
    on(pane, 'keydown', e => {
      if (!image || e.ctrlKey || e.altKey || e.metaKey) return;
      const commands = {
        ArrowUp: () => move(1, [0,-64], [0,0]), ArrowDown: () => move(1, [0,64], [0,0]),
        ArrowLeft: () => move(1, [-64,0], [0,0]), ArrowRight: () => move(1, [64,0], [0,0]),
        Home: fit, '+': () => move(1.5), '=': () => move(1.5), '-': () => move(1/1.5),
      };
      if (!Object.hasOwn(commands, e.key)) return;
      e.preventDefault();
      commands[e.key]();
    });
    press('lake-in', () => move(1.5));
    press('lake-out', () => move(1/1.5));
    const observer = new ResizeObserver(repaint);
    observer.observe(pane);

    const years = [...datesRow.children];
    function load(year) {
      const id = ++request;
      clearTimeout(timer);
      // An in-flight relief request must not replace the new date's notice.
      if (!pendingYear && $('lake-tilt').disabled) flat();
      const already = year === active;
      pendingYear = already ? null : year;
      $('lake-tilt').disabled = !already;
      for (const b of years) {
        b.setAttribute('aria-pressed', b.dataset.year === active);
        b.classList.toggle('pending', b.dataset.year === year && !already);
      }
      if (already) {
        notice('');
        return repaint();
      }
      notice('Opening ' + year + ' aerial…');
      repaint();
      const photo = new Image();
      photo.draggable = false;
      const [date, elevation, estimated] = dates[year];
      photo.alt = 'Trinidad Lake from above on ' + date + '. River to the west, dam to the east.';
      function settle(ok) {
        if (!live() || id !== request) return;
        request++;
        pendingYear = null;
        clearTimeout(timer);
        $('lake-tilt').disabled = false;
        for (const b of years) b.classList.remove('pending');
        if (!ok || photo.naturalWidth !== width || photo.naturalHeight !== height) {
          notice('Couldn’t open ' + year + '. ' + (active ? 'Still showing ' + active + '.' : 'Use the place descriptions or try another year.'), () => load(year));
          return repaint();
        }
        active = year;
        if (!state.raised) model?.releasePhoto();
        image?.remove();
        image = photo;
        surface.prepend(image);
        for (const b of years) b.setAttribute('aria-pressed', b.dataset.year === year);
        for (const id of visible) $(id).hidden = false;
        marks.hidden = $('lake-labels').getAttribute('aria-pressed') === 'false';
        for (const row of areaList.children) {
          if (row.dataset.year === active) row.setAttribute('aria-current', 'true');
          else row.removeAttribute('aria-current');
        }
        $('lake-date').textContent = date + ' · Lake elevation ' +
          (estimated ? '≈' : '') + (elevation * (metric ? .3048 : 1)).toLocaleString('en-US',
            { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + (metric ? ' m' : ' ft');
        notice('');
        paint();
      }
      timer = setTimeout(() => settle(false), 20000);
      photo.src = 'assets/trinidad-' + year + '.webp?v=Trinidad3';
      photo.decode().then(() => settle(true), () => settle(false));
    }
    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      clearTimeout(reliefTimer);
      cancelAnimationFrame(animation);
      observer.disconnect();
      model?.dispose();
      for (const id of [...visible, 'lake-rotate', 'lake-years']) $(id).hidden = true;
      $('lake-tilt').disabled = false;
      $('lake-tilt').setAttribute('aria-pressed', 'false');
      retry.onclick = null;
      status.classList.remove('over-photo');
      landNote.hidden = true;
      $('lake-relief-note').hidden = true;
      $('lake-flat-note').hidden = false;
      $('lake-coverage').hidden = true;
      areaList.replaceChildren();
      surface.replaceChildren();
      marks.replaceChildren();
      list.replaceChildren();
      $('lake-place').replaceWith(defaultText);
      $('lake-date').textContent = 'Historical photos · Choose a year';
    }, { once: true });
    marks.hidden = true;
    datesRow.hidden = false;
    for (const button of years) on(button, 'click', () => load(button.dataset.year));
    load('2023');
  }
  return { mount, project, places, frame, readLand, dates };
})();
