// Local east/south feet from the group pin. Interpreted from NAIP imagery.
// These lines describe the illustration. They are not parking or access boundaries.
globalThis.TrinidadGeography = (() => {
  const north = 0;
  const trace = (points) => points.map(([x, z]) => ({ x, z }));
  const parking = { x: 0, z: 0 };
  const bluff = { x: 105, z: -86 };
  const restroom = { x: 276, z: 1060 }; // Approximate South Shore Trailhead, COTREX.
  const road = trace([
    [-842, 214], [-702, 172], [-604, 166], [-410, 167], [-123, 170],
    [272, 181], [703, 195], [1202, 216], [1530, 214], [1810, 188], [2630, 41],
  ]);
  const approachRoad = trace([
    [-985, 1256], [-809, 1225], [-478, 1153], [-202, 1101], [18, 1080],
    [253, 1048], [521, 977], [656, 918], [839, 844], [1110, 817],
    [1495, 908], [1736, 899], [1918, 738], [2450, 569],
  ]);
  const paths = [
    trace([[75, 176], [92, 132], [96, 97], [116, 65]]),
    trace([[258, 180], [334, 127], [397, 85], [496, 2], [539, -44]]),
  ];
  const trees = trace([[314, 158], [392, 131], [422, 141], [457, 137], [497, 146], [524, 149]]);

  // Find the first exposed bank from open water. A higher pool can cover
  // the entire gravel track near the pin. Continue toward rising land east.
  function inlet(grid, y) {
    const probe = trace([[-116, -600], [-70, 60], [55, 154], [245, 172]]);
    for (let j = 1; j < probe.length; j++) {
      const a = probe[j - 1], b = probe[j];
      const n = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 2);
      const at = (t) => ({ x: a.x + (b.x - a.x) * t / n, z: a.z + (b.z - a.z) * t / n });
      const dry = ({ x, z }) => grid.surface(x, z) >= y;
      for (let k = 1; k <= n; k++) {
        if (!dry(at(k))) continue;
        let lo = k - 1, hi = k;
        for (let m = 0; m < 20; m++) {
          const mid = (lo + hi) / 2;
          if (dry(at(mid))) hi = mid;
          else lo = mid;
        }
        return at(hi);
      }
    }
    throw Error('Waterline outside the South Shore model');
  }
  function landmarks(grid, site, level) {
    return {
      parking, restroom, bluff, wall: site.shelf, rocks: site.garden, snag: site.snag,
      inlet: inlet(grid, level - site.level.origin),
    };
  }
  // Scenic cameras in feet. Look toward the lake on entry and the moving
  // shoreline on return. Skip shallow or exposed patches along the sightline.
  function approach(grid, surface, head) {
    const dx = -114 - head.x, dz = -760 - head.z;
    const length = Math.hypot(dx, dz);
    const place = (d, y) => [head.x + (d * dx) / length, surface + y, head.z + (d * dz) / length];
    let start = 0;
    while (start < length) {
      const [x, , z] = place(start, 0);
      if (surface - grid.surface(x, z) >= 9.3) break;
      start++;
    }
    const eye = place(start, 1.4);
    return {
      entry: [eye, place(start + 56, 1.4)],
      descent: [place(start, -5), place(start + 25, -10)],
      glide: [(1.9 * dx) / length, -0.55, (1.9 * dz) / length],
      ascent: [place(start, -3), place(start - 10, 2)],
      back: [eye, place(0, 2)],
    };
  }
  function closeView(place, marks, grid, water) {
    const eye = water + 1.4;
    if (place === 'parking') {
      const h = Math.max(grid.surface(38, 186), water);
      return [[38, h + 9, 186], [0, h - 4, 32]];
    }
    if (place === 'inlet') {
      const { x, z } = marks.inlet;
      return [[x - 16, eye, z - 41], [x, eye + 2.2, z]];
    }
    if (place === 'bluff') {
      const { x, z } = marks.bluff;
      // Stay lake-side even when the spit extends further at low water.
      let offshore = z - 63;
      while (offshore > -650 && grid.surface(x - 52, offshore) > water - 3) offshore -= 2;
      return [[x - 52, eye, offshore], [x, Math.max(grid.surface(x, z), water) + 1, z]];
    }
    if (place === 'wall') {
      const { x, z } = marks.wall;
      const h = grid.surface(x, z);
      return [[x - 14, h + 6, z - 17], [x, h + 3.2, z]];
    }
    if (place === 'snag') {
      const { x, z } = marks.snag;
      return [[x, eye, z], [0, eye + 15, 0]];
    }
    return null;
  }
  return { terrainEdition: 4, restroom, road, approachRoad, trees, paths, north, landmarks, approach, closeView };
})();
