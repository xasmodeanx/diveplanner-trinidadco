// Independent of Three and the worksheet. Elevations here are feet above 6120 NGVD 29.
globalThis.readTrinidadTerrain = function readTrinidadTerrain(data) {
  // A cached page may import this decoder with both of its valid tiles.
  // Decline the new bed if that page is still playing a different route.
  if (typeof Site !== 'undefined' && Site?.terrainEdition !== readTrinidadTerrain.terrainEdition)
    throw Error('Unexpected route edition');
  const { nx, nz, x: x0, z: z0, heights } = data;
  if (
    nx !== 221 ||
    nz !== 305 ||
    !Number.isFinite(x0) ||
    !Number.isFinite(z0) ||
    x0 !== -540 ||
    z0 !== -1180 ||
    typeof heights !== 'string' ||
    heights.length !== 4 * Math.ceil((nx * nz * 2) / 3)
  )
    throw Error('Invalid model header');
  const bytes = Uint8Array.from(atob(heights), (c) => c.charCodeAt(0));
  if (bytes.length !== 2 * nx * nz) throw Error('Truncated model');
  // Reject same-length damage too. FNV-1a detects accidental changes to this edition.
  let hash = 2166136261;
  for (const byte of bytes) hash = Math.imul(hash ^ byte, 16777619) >>> 0;
  if (hash !== 0x2a770d67) throw Error('Unexpected model edition');
  const view = new DataView(bytes.buffer);
  const grid = Float64Array.from({ length: nx * nz }, (_, i) => view.getInt16(2 * i, true) / 100);
  if (grid.reduce((a, b) => Math.min(a, b)) !== 13.41 || grid.reduce((a, b) => Math.max(a, b)) !== 81.51)
    throw Error('Unexpected model elevations');
  const x1 = x0 + 5 * (nx - 1),
    z1 = z0 + 5 * (nz - 1);
  const clamp = (v, hi) => Math.max(0, Math.min(v, hi));
  // Boundary extension is for shading samples beyond the tile.
  function bed(x, z) {
    const col = clamp((x - x0) / 5, nx - 1),
      row = clamp((z - z0) / 5, nz - 1);
    const i = Math.min(nx - 2, Math.floor(col)),
      j = Math.min(nz - 2, Math.floor(row));
    const a = col - i,
      b = row - j,
      k = i + nx * j;
    return (
      (1 - b) * ((1 - a) * grid[k] + a * grid[k + 1]) + b * ((1 - a) * grid[k + nx] + a * grid[k + nx + 1])
    );
  }
  // Same diagonal and 2.5 ft subdivision as the rendered triangles.
  function surface(x, z) {
    const col = (x - x0) / 2.5,
      row = (z - z0) / 2.5,
      i = Math.floor(col),
      j = Math.floor(row);
    const left = x0 + 2.5 * i,
      top = z0 + 2.5 * j,
      a = col - i,
      b = row - j;
    const pick = bed;
    const p = pick(left + 2.5, top),
      q = pick(left, top + 2.5);
    if (a + b <= 1) return (1 - a - b) * pick(left, top) + a * p + b * q;
    return (a + b - 1) * pick(left + 2.5, top + 2.5) + (1 - b) * p + (1 - a) * q;
  }
  return { nx, nz, x0, z0, x1, z1, bed, surface };
};
globalThis.readTrinidadTerrain.terrainEdition = 3;

// A 20 ft display mesh surrounds the detail tile. The atlas uses both.
// Measurements, camera contacts and the snag use the detailed model above.
globalThis.readTrinidadBasin = function readTrinidadBasin(encoded, grid) {
  const nx = 286,
    nz = 222,
    spacing = 20;
  const x0 = grid.x0 - 2300,
    z0 = grid.z0 - 1960;
  const x1 = x0 + spacing * (nx - 1),
    z1 = z0 + spacing * (nz - 1);
  if (typeof encoded !== 'string' || encoded.length !== 4 * Math.ceil((nx * nz * 2) / 3))
    throw Error('Invalid basin header');
  const bytes = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0));
  let hash = 2166136261;
  for (const byte of bytes) hash = Math.imul(hash ^ byte, 16777619) >>> 0;
  if (bytes.length !== nx * nz * 2 || hash !== 0x81a8789e) throw Error('Unexpected basin edition');
  const data = new DataView(bytes.buffer);
  const height = (i, j) => data.getInt16(2 * (i + j * nx), true) / 100;
  const west = 115,
    north = 98;
  const east = west + (grid.x1 - grid.x0) / spacing;
  const south = north + (grid.z1 - grid.z0) / spacing;
  const inside = (i, j) => i >= west && i <= east && j >= north && j <= south;
  const ratio = spacing / 2.5;

  // Address the cove's row-major vertices directly. A coarse cell sharing a
  // fine edge fans out to every sample on that edge, leaving no T-junctions.
  function extend(xyz, indices, relief, cols) {
    const lookup = new Uint32Array(nx * nz);
    for (let j = 0; j < nz; j++) {
      for (let i = 0; i < nx; i++) {
        const k = j * nx + i;
        if (inside(i, j)) {
          lookup[k] = ratio * ((j - north) * cols + i - west);
          continue;
        }
        lookup[k] = xyz.length / 3;
        const y = height(i, j);
        xyz.push(x0 + spacing * i, y, z0 + spacing * j);
        let sum = 0;
        for (const p of [
          height(Math.max(i - 1, 0), j),
          height(Math.min(i + 1, nx - 1), j),
          height(i, Math.max(j - 1, 0)),
          height(i, Math.min(j + 1, nz - 1)),
        ])
          sum += Math.atan(Math.max(0, (p - y) / spacing));
        relief.push(0.97 - (0.91 * sum) / 4);
      }
    }
    function fan(a, b, tip) {
      const step = (b - a) / ratio;
      for (let k = 0; k < ratio; k++) indices.push(a + k * step, a + (k + 1) * step, tip);
    }
    for (let j = 0; j < nz - 1; j++) {
      for (let i = 0; i < nx - 1; i++) {
        if (i >= west && i < east && j >= north && j < south) continue;
        const k = i + j * nx;
        const a = lookup[k],
          b = lookup[k + 1],
          c = lookup[k + nx],
          d = lookup[k + nx + 1];
        const alongX = i >= west && i < east;
        const alongZ = j >= north && j < south;
        if (alongX && j === south) fan(b, a, c);
        else if (alongZ && i === east) fan(a, c, b);
        else indices.push(a, c, b);
        if (alongX && j === north - 1) fan(c, d, b);
        else if (alongZ && i === west - 1) fan(d, b, c);
        else indices.push(b, c, d);
      }
    }
  }

  // Sample the same triangles for the road. In each fan, intersect the
  // ray from its tip through the query point with the fine boundary.
  function surface(x, z) {
    const u = (x - x0) / spacing,
      v = (z - z0) / spacing;
    if (u < 0 || v < 0 || u > nx - 1 || v > nz - 1) throw Error('Outside basin');
    if (inside(u, v)) return grid.surface(x, z);
    const i = Math.min(nx - 2, Math.floor(u)),
      j = Math.min(nz - 2, Math.floor(v)),
      a = u - i,
      b = v - j;
    const alongX = i >= west && i < east;
    const alongZ = j >= north && j < south;
    if (a + b <= 1) {
      if (alongX && j === south && b < 1)
        return b * height(i, j + 1) + (1 - b) * grid.surface(x0 + spacing * (i + a / (1 - b)), grid.z1);
      if (alongZ && i === east && a < 1)
        return a * height(i + 1, j) + (1 - a) * grid.surface(grid.x1, z0 + spacing * (j + b / (1 - a)));
      return (1 - a - b) * height(i, j) + a * height(i + 1, j) + b * height(i, j + 1);
    }
    if (alongX && j === north - 1)
      return (1 - b) * height(i + 1, j) + b * grid.surface(x0 + spacing * (i + 1 - (1 - a) / b), grid.z0);
    if (alongZ && i === west - 1)
      return (1 - a) * height(i, j + 1) + a * grid.surface(grid.x0, z0 + spacing * (j + 1 - (1 - b) / a));
    return (a + b - 1) * height(i + 1, j + 1) + (1 - a) * height(i, j + 1) + (1 - b) * height(i + 1, j);
  }
  return { nx, nz, x0, z0, x1, z1, spacing, height, extend, surface };
};
