// JB-206. Surround the local model with graduated relief, in the SAME
// east/up/south feet. Only the local grid can answer a measurement request.
// See tools/lake_extent.py for the coordinate and water-edge assumptions.
globalThis.LakeLandscape = (() => {
  'use strict';
  const ft = 2 * Math.cos(37.1362093 * Math.PI / 180) / .3048;

  // The endpoints must coincide exactly with the existing 20 ft grid.
  // Intervals step down from 320 ft in the foothills to 40 ft at the lake.
  function axis(a, b, west, east) {
    const points = [];
    for (let i = 65; i > 0; i--) points.push(a - west * 40 - i * 320);
    for (let x = a - west * 40; x < b; x += 40) points.push(x);
    for (let i = 0; i <= east; i++) points.push(b + i * 40);
    for (let i = 1; i <= 65; i++) points.push(b + east * 40 + i * 320);
    return points;
  }

  // Reject stale or partial files without affecting the dive, plan or QR.
  function read(text, basin) {
    const xs = axis(-2840, 2860, 256, 96);
    const zs = axis(-3140, 1280, 80, 70);
    const nx = xs.length, nz = zs.length;
    if (typeof text !== 'string' || text.length !== 4 * Math.ceil(nx * nz * 2 / 3))
      throw Error('Incomplete lake relief');
    const bytes = Uint8Array.from(atob(text), c => c.charCodeAt(0));
    let checksum = 2166136261;
    for (const byte of bytes) checksum = Math.imul(checksum ^ byte, 16777619) >>> 0;
    if (bytes.length !== nx * nz * 2 || checksum !== 0x958db9c8)
      throw Error('Unexpected lake relief');
    const view = new DataView(bytes.buffer);
    const west = xs.indexOf(basin.x0), east = xs.indexOf(basin.x1);
    const north = zs.indexOf(basin.z0), south = zs.indexOf(basin.z1);
    if (Math.min(west, east, north, south) < 1 || basin.spacing !== 20)
      throw Error('Unexpected South Shore bounds');
    const local = (i, j) => i >= west && i <= east && j >= north && j <= south;
    const height = (i, j) => local(i, j)
      ? basin.height((xs[i] - basin.x0) / 20, (zs[j] - basin.z0) / 20)
      : view.getInt16(2 * (i + j * nx), true) / 8;

    // Heights for orientation labels only. Avoid a distant label under a hill.
    function elevation(x, z) {
      const index = (axis, value) => {
        const upper = axis.findIndex(p => p > value);
        return upper < 0 ? axis.length - 1 : Math.max(0, upper - 1);
      };
      const i = Math.min(nx - 2, index(xs, x)), j = Math.min(nz - 2, index(zs, z));
      return Math.max(height(i, j), height(i + 1, j), height(i, j + 1), height(i + 1, j + 1));
    }

    // Emit independent near and far draw ranges. The far ring's inside edge
    // has one vertex for every basin vertex, including the short final cell.
    // Only at distance is a coarse patch drawn instead of the full local mesh.
    function geometry(T) {
      const positions = [], relief = [], faces = [], bridges = [], inset = [];
      function vertex(x, y, z, light) {
        positions.push(x, y, z);
        relief.push(light);
        return relief.length - 1;
      }
      for (let j = 0; j < nz; ++j) {
        for (let i = 0; i < nx; ++i) {
          const y = height(i, j);
          let shade = 0;
          for (const [u, v] of [[i-1,j],[i+1,j],[i,j-1],[i,j+1]]) {
            if (u < 0 || v < 0 || u >= nx || v >= nz) continue;
            const width = Math.abs(xs[i] - xs[u]) + Math.abs(zs[j] - zs[v]);
            shade += Math.atan(Math.max(0, height(u, v) - y) / width);
          }
          vertex(xs[i], y, zs[j], .97 - .2275 * shade);
        }
      }
      function split(a, b, c, x, z) {
        const y = basin.height((x - basin.x0) / 20, (z - basin.z0) / 20);
        const mid = vertex(x, y, z, .5 * (relief[a] + relief[b]));
        // Only the local mesh needs a 20 ft midpoint. When the inset
        // replaces it, use a matching 40 ft edge on both sides.
        bridges.push(a, mid, c, mid, b, c);
        inset.push(a, b, c);
      }
      for (let j = 0; j < nz - 1; j++) {
        const alongZ = j >= north && j < south, z = zs[j], tall = zs[j + 1] - z === 40;
        for (let i = 0; i < nx - 1; i++) {
          const alongX = i >= west && i < east, x = xs[i], wide = xs[i + 1] - x === 40;
          const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1;
          if (alongX && alongZ) {
            inset.push(a, c, b, b, c, d);
            continue;
          }
          if (wide && alongX && j === south) split(b, a, c, x + 20, z);
          else if (tall && alongZ && i === east) split(a, c, b, x, z + 20);
          else faces.push(a, c, b);
          if (wide && alongX && j === north - 1) split(c, d, b, x + 20, zs[j + 1]);
          else if (tall && alongZ && i === west - 1) split(d, b, c, xs[i + 1], z + 20);
          else faces.push(b, c, d);
        }
      }
      const mesh = new T.BufferGeometry();
      mesh.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
      mesh.setAttribute('relief', new T.Float32BufferAttribute(relief, 1));
      mesh.setIndex(bridges.concat(faces, inset));
      mesh.computeVertexNormals();
      return { mesh, start: bridges.length, ring: bridges.length + faces.length,
        all: faces.length + inset.length };
    }
    return { nx, nz, xs, zs, geometry, elevation, height,
      x0: xs[0], x1: xs.at(-1), z0: zs[0], z1: zs.at(-1) };
  }

  // Registered photo-pixel positions shared with the optional historic photos.
  function landmarks(map, site) {
    const pin = map.project(site.latitude, site.longitude);
    return map.places(pin).map(({ id, name, title, x, y }) => ({
      id, name, title, x: ft * (x - pin.x), z: ft * (y - pin.y),
    }));
  }
  // Fit the reservoir between the controls. North is up on wide screens.
  // On tall phones align the long axis with the screen. The compass follows
  // the same camera and can always restore north up. All distances are feet.
  function framing(width, height, pin, northUp) {
    const angle = northUp ? 0 : pin ? -.18 : width < height * 1.18 ? 1.23 : .06;
    const tilt = northUp ? .0001 : pin ? .51 : .16;
    const cs = Math.cos(angle), sn = Math.sin(angle);
    const top = Math.min(82, height * .2), bottom = Math.min(125, height * .28);
    const inset = Math.min(54, width * .13);
    const focal = height / (2 * Math.tan(22 * Math.PI / 180));
    let x, z, distance;
    if (pin) {
      x = pin.x;
      z = pin.z;
      distance = Math.max(3650, Math.min(7600, 3800 * height / width));
    } else {
      // Extrema of the banks on the three aerials plus the upper dam.
      const bounds = [[396,1520],[673,1740],[1680,1615],[2150,1480],[2495,1310],
        [3000,1160],[3220,930],[3070,610],[2450,440],[2050,600],[1640,702],[945,1155]];
      const u = [], v = [];
      for (const [i, j] of bounds) {
        const a = (i-2531.672674)*ft, b = (j-1233.174405)*ft;
        u.push(a*cs+b*sn);
        v.push(b*cs-a*sn);
      }
      const mid = a => (Math.max(...a)+Math.min(...a))/2;
      const size = a => Math.max(...a)-Math.min(...a);
      x = mid(u)*cs-mid(v)*sn;
      z = mid(u)*sn+mid(v)*cs;
      const span = Math.max(size(u)/(width-2*inset), size(v)/(height-top-bottom));
      distance = Math.min(52000, focal*span + 7600*Math.sin(tilt));
    }
    const rise = distance * Math.sin(tilt);
    return { x, z, shift: (bottom-top)/2, offset: [-sn*rise, distance*Math.cos(tilt), cs*rise] };
  }
  return { read, landmarks, framing, terrainEdition: 4 };
})();
