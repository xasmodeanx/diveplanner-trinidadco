// JB-025, JB-032, JB-155. Illustrated strata at South Shore. The rock
// skin supplies collision clearance but never changes map elevations.
globalThis.createLedges = function createLedges(T, grid, material) {
  const xyz = [],
    shades = [];
  let seed = 20261220;
  const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  const jitter = (r) => r * (random() * 2 - 1);
  const face = (a, b, c) => {
    for (const p of [a, b, c]) {
      xyz.push(p[0], p[1], p[2]);
      shades.push(p[3]);
    }
  };

  // Strata taper into the model at the back. Small offsets between courses
  // make shadowed joints without a second render pass.
  function plate(x, z, w, d, base, h, turn) {
    const slices = 12;
    const corners = [];
    for (let k = 0; k < slices; k++) {
      const a = -k * 2 * Math.PI / slices + jitter(.11);
      const u = w * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** .64 * (1 + jitter(.11));
      const v = d * Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** .68 * (1 + jitter(.14));
      corners.push([u * Math.cos(turn) - v * Math.sin(turn),
        u * Math.sin(turn) + v * Math.cos(turn), jitter(.08)]);
    }
    const tint = .83 + jitter(.16);
    const courses = [[0,.81,.3], [.13,1,.65], [.8,1.04,.97], [1,.88,1.15]];
    let previous;
    for (const [t, r, shade] of courses) {
      const ring = corners.map(([dx, dz, chip]) => {
        const a = x + dx * r, b = z + dz * r;
        const y = grid.surface(a, b) + base + h * (t + chip) + .016 * dx;
        return [a, y, b, shade * tint];
      });
      for (let k = 0; k < slices; k++) {
        const n = (k + 1) % slices;
        if (previous) {
          face(previous[k], previous[n], ring[k]);
          face(previous[n], ring[n], ring[k]);
        }
        if (t === 1) face([x, grid.surface(x, z) + base + h * 1.04, z, tint], ring[k], ring[n]);
        if (t === 0) face([x, grid.surface(x, z) + base, z, tint * .42], ring[n], ring[k]);
      }
      previous = ring;
    }
  }
  function stratum(x, z, w, d, count, scale, angle) {
    let base = -.53 * scale;
    for (let j = 0; j < count; j++) {
      const rise = scale * (.57 + random() * .63);
      plate(x + jitter(.56), z + .31 * j, w * (1 + jitter(.17)), d * (1 + jitter(.13)),
        base, rise, angle + jitter(.084));
      base += rise * .83;
    }
  }
  // Illustrated shelf, stepped back from the walleye's pocket.
  for (let i = -10; i <= 10; i++) {
    const x = 71 + i * 10, z = -755 + Math.sin(i * .65) * 1.8 + .21 * i;
    stratum(x, z, 6 + random() * 3, 5.6 + random() * 2.4, 4 + (i + 10) % 3, 1.37, .07);
    stratum(x + 2, z + 10, 7, 5.7, 3, .98, -.036);
    if (Math.abs(i) > 2) stratum(x, z - 11, 4.6, 3, 2, .89, .16);
  }
  // Fragments distributed below the point, and low ribs flanking the rock garden.
  for (let i = 0; i < 48; i++) {
    const z = -677 + i * 10.9;
    const x = 101 + 28 * Math.sin(i * .22) + jitter(8);
    stratum(x, z, 6 + random() * 3, 3.7 + random() * 2, 2 + i % 3, .79, -.58);
  }
  for (let i = 0; i < 11; i++)
    stratum(-135 + i * 9, -613 + 2.3 * Math.sin(i), 6.1, 4.8, 3 + i % 2, 1.15, .09);
  for (let i = 0; i < 180; i++) {
    const r = .36 + random() * 1.2;
    const x = 71 + jitter(110), z = -754 + jitter(34);
    if (Math.abs(x - 69) < 14 && z < -757) continue;
    plate(x, z, r, r * .75, -.36, r * .55, i);
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(xyz, 3));
  geometry.setAttribute('relief', new T.Float32BufferAttribute(shades, 1));
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  const mesh = new T.Mesh(geometry, material);
  mesh.name = 'South Shore strata';
  // Project the static rock onto a small sunlight depth map once. This
  // lets projecting lips shade the slabs below without a new shadow pass
  // on every frame. Only the illustrated material reads this texture.
  if (material.uniforms?.rockShade) {
    const width = 512,
      height = 1024;
    const data = new Uint8Array(width * height * 4);
    const project = (i) => {
      const y = xyz[i + 1];
      return [
        ((xyz[i] + 0.5 * y + 200) * width) / 480 - 0.5,
        ((xyz[i + 2] - (26 / 60) * y + 840) * height) / 1040 - 0.5,
        y,
      ];
    };
    for (let i = 0; i < xyz.length; i += 9) {
      const [x, z, y] = project(i),
        [bx, bz, by] = project(i + 3),
        [cx, cz, cy] = project(i + 6);
      const area = (bx - x) * (cz - z) - (bz - z) * (cx - x);
      if (Math.abs(area) < 0.0001) continue;
      const left = Math.max(0, Math.ceil(Math.min(x, bx, cx)));
      const right = Math.min(width - 1, Math.floor(Math.max(x, bx, cx)));
      const end = Math.min(height - 1, Math.floor(Math.max(z, bz, cz)));
      for (let row = Math.max(0, Math.ceil(Math.min(z, bz, cz))); row <= end; row++)
        for (let col = left; col <= right; col++) {
          const u = ((col - x) * (cz - z) - (row - z) * (cx - x)) / area;
          const v = ((row - z) * (bx - x) - (col - x) * (bz - z)) / area;
          if (u < 0 || v < 0 || u + v > 1) continue;
          const index = 4 * (col + width * row);
          const sunHeight = y + u * (by - y) + v * (cy - y);
          data[index] = Math.max(data[index], Math.round((sunHeight + 12) * 255 / 96));
        }
    }
    const shade = new T.DataTexture(data, width, height, T.RGBAFormat);
    shade.minFilter = shade.magFilter = T.LinearFilter;
    shade.needsUpdate = true;
    material.uniforms.rockShade.value = shade;
  }

  // JB-155. A downward ray finds the visible roof, including the overhang.
  // Only the camera uses this clearance. No intersections means no extra
  // constraint; the original terrain still supplies the swimmer's floor.
  // Index projected triangles in four-foot cells once so movement never
  // traverses every triangle in the cove. Use the same float vertices as
  // the draw call. A cell can contain multiple beds and empty space.
  const probe = new T.Ray(new T.Vector3(), new T.Vector3(0, -1, 0));
  const { min, max } = geometry.boundingBox;
  const col = (x) => Math.floor((x - min.x) / 4);
  const row = (z) => Math.floor((z - min.z) / 4);
  const columns = col(max.x) + 1,
    cells = [];
  const a = new T.Vector3(),
    b = new T.Vector3(),
    c = new T.Vector3(),
    hit = new T.Vector3();
  const pos = geometry.attributes.position;
  function triangle(i) {
    a.fromBufferAttribute(pos, i);
    b.fromBufferAttribute(pos, i + 1);
    c.fromBufferAttribute(pos, i + 2);
  }
  for (let i = 0; i < pos.count; i += 3) {
    triangle(i);
    const endX = col(Math.max(a.x, b.x, c.x)),
      endZ = row(Math.max(a.z, b.z, c.z));
    for (let j = row(Math.min(a.z, b.z, c.z)); j <= endZ; j++)
      for (let k = col(Math.min(a.x, b.x, c.x)); k <= endX; k++) (cells[j * columns + k] ??= []).push(i);
  }
  function top(x, z) {
    if (x < min.x || x > max.x || z < min.z || z > max.z) return -Infinity;
    const candidates = cells[row(z) * columns + col(x)];
    if (!candidates) return -Infinity;
    probe.origin.set(x, max.y + 1, z);
    let roof = -Infinity;
    for (const i of candidates) {
      triangle(i);
      if (probe.intersectTriangle(a, b, c, false, hit)) roof = Math.max(roof, hit.y);
    }
    return roof;
  }
  return { mesh, top };
};
