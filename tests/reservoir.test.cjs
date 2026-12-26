'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

require('../src/reservoir.js');
require('../src/relief.js');
require('../src/grid.js');
require('../src/basin.js');
require('../src/terrain.js');

const lake = TrinidadMap;
const pin = lake.project(37.1362093, -104.5615334);
const places = lake.places(pin);

test('JB-206 the entire lake, group pin, dam and both banks fit the opening frame', () => {
  // Inverse-transform checks against original GeoTIFF coordinates, not screen positions.
  assert.ok(Math.abs(pin.x - 2531.6727) < 0.001 && Math.abs(pin.y - 1233.1744) < 0.001);
  for (const bad of [[0, 0], [37, NaN], [90, -104], [37, Infinity]])
    assert.throws(() => lake.project(...bad), RangeError);
  const at = id => places.find(p => p.id === id);
  assert.equal(at('south').x, pin.x);
  assert.equal(at('south').y, pin.y);
  assert.ok(at('north').y < pin.y && at('west').x < pin.x && at('dam').x > pin.x);
  assert.ok(at('ramp').x < at('dam').x && at('ramp').x > at('carpios').x);
  // CPW's habitat reference points fall inside the two cove views. These
  // are independent landmarks, not destinations or marker coordinates.
  for (const [id, lat, lon] of [['levsa', 37.14199, -104.57747], ['carpios', 37.14648, -104.56337]]) {
    const p = lake.project(lat, lon);
    const place = at(id);
    assert.ok(Math.hypot(p.x - place.x, p.y - place.y) < place.span / 2, id);
  }
  for (const [w, h] of [[320, 250], [393, 434], [440, 325], [1094, 831], [2220, 660]]) {
    const frame = lake.frame(w, h, { x: 1870, y: 1024, zoom: 1, yaw: 0, raised: false });
    for (const { x, y } of [...places, { x: 440, y: 360 }, { x: 3250, y: 1690 }]) {
      const [u, v] = frame.screen(x, y);
      assert.ok(u > 0 && u < w && v > 0 && v < h, [w, h, u, v].join(', '));
    }
    assert.ok(Math.abs(frame.metres - 1.594) < 0.002);
  }
});

test('JB-206 panning and zoom anchors stay registered across flat and tilted headings', () => {
  for (const raised of [false, true]) {
    for (const yaw of [0, 45, 90, -135, 180, 270, 360]) {
      const frame = lake.frame(375, 311, { ...pin, zoom: 3.25, raised, yaw });
      for (const p of places) {
        const [u, v] = frame.screen(p.x, p.y);
        const [dx, dy] = frame.offset(u - 375 / 2, v - 311 / 2);
        assert.ok(Math.hypot(p.x - pin.x - dx, p.y - pin.y - dy) < 1e-8);
      }
    }
  }
});

test('JB-206 reviewed aerial dates, images and USGS land grid remain paired', () => {
  const sha = data => crypto.createHash('sha256').update(data).digest('hex');
  for (const [year, date, feet, estimated, acres, hash] of [
    [2013, 'July 18, 2013', 6164.29, true, 426, '6759310d92b908073a40d2db51146db574b55b3228c9fc2dea950b5cf0ac7887'],
    [2019, 'Sept 21, 2019', 6182.87, false, 694, '683b5c7b1061137659a9bb2e71b35a23508b99efa3ae3894312e8864caae25c3'],
    [2023, 'Sept 20, 2023', 6179.62, false, 670, '5ea191f83976efe066d17eafda79f4b6b4725fe91ad1a08c2c27e3c408a446d7'],
  ]) {
    assert.deepEqual(lake.dates[year], [date, feet, estimated, acres]);
    const image = fs.readFileSync(path.join(__dirname, '..', 'assets', 'trinidad-' + year + '.webp'));
    assert.equal(sha(image), hash);
    assert.equal(image.subarray(8, 12).toString(), 'WEBP');
  }
  const raw = Buffer.from(TrinidadRelief, 'base64');
  assert.equal(sha(raw), 'fa81b795d498d664ebb1fbda46bde2221a124ab5a064e184d5e027338328326c');
  assert.equal(lake.readLand(TrinidadRelief).length, 481 * 257);
  const metres = (x, y) => raw[y / 8 * 481 + x / 8] + 1840;
  assert.equal(metres(3008, 704), 1915, 'dam crest');
  assert.equal(metres(2120, 904), 1888, 'flat DEM water surface');
  for (const input of [undefined, TrinidadRelief.slice(4), 'AAAA' + TrinidadRelief.slice(4)])
    assert.throws(() => lake.readLand(input));
});

// USACE CWMS SPA Trinidad.Elev;Area and Elev;Stor, effective 2019-11-01.
// ft NGVD 29, acres, acre-feet. These are whole-reservoir upper bounds
// for the smaller illustration. Passing cannot establish a point depth.
const limits = [
  [6115, 0, 0], [6116, 1, 0], [6117, 1, 1], [6118, 2, 3], [6119, 15, 10],
  [6120, 29, 32], [6125, 82, 342], [6130, 97, 787], [6135, 147, 1365],
  [6140, 182, 2209], [6145, 235, 3251], [6150, 282, 4526], [6155, 334, 6072],
  [6160, 374, 7844], [6165, 439, 9858], [6170, 519, 12258], [6175, 599, 15046],
  [6177.53, 642, 16617], [6180, 674, 18245], [6181.32, 686, 19142],
  [6185, 707, 21704], [6190, 786, 25446],
];

// Visit the displayed triangles once per check, including all seam fans.
// Areas are horizontal square feet. Vertex heights are relative to 6,120 ft.
function forEachTriangle(grid, basin, visit) {
  const xyz = [], indices = [];
  const cols = 1 + (grid.x1 - grid.x0) / 2.5;
  for (let z = grid.z0; z <= grid.z1; z += 2.5) {
    for (let x = grid.x0; x <= grid.x1; x += 2.5) {
      const k = xyz.length;
      const y = grid.bed(x, z);
      xyz.push(x, y, z);
      if (x === grid.x0 || z === grid.z0) continue;
      const b = xyz[k - 3 * cols + 1], c = xyz[k - 2];
      visit(3.125, xyz[k - 3 * cols - 2], b, c);
      visit(3.125, y, b, c);
    }
  }
  basin.extend(xyz, indices, [], cols);
  for (let i = 0; i < indices.length; i += 3) {
    const a = 3 * indices[i], b = 3 * indices[i + 1], c = 3 * indices[i + 2];
    const area = Math.abs((xyz[b] - xyz[a]) * (xyz[c + 2] - xyz[a + 2])
      - (xyz[c] - xyz[a]) * (xyz[b + 2] - xyz[a + 2])) / 2;
    visit(area, xyz[a + 1], xyz[b + 1], xyz[c + 1]);
  }
}

test('JB-021 JB-206 local simulation cannot exceed whole-reservoir area or storage', () => {
  const grid = readTrinidadTerrain(TrinidadGrid);
  const basin = readTrinidadBasin(TrinidadBasin, grid);
  // Assign each triangle its deepest vertex over the entire footprint.
  // This overestimates both quantities, including at a partly wet edge.
  const areas = new Map();
  function worst(area, a, b, c) {
    const y = 6120 + Math.min(a, b, c);
    areas.set(y, (areas.get(y) || 0) + area);
  }
  forEachTriangle(grid, basin, worst);
  assert.equal([...areas.values()].reduce((a, b) => a + b),
    (basin.x1 - basin.x0) * (basin.z1 - basin.z0));
  for (const [level, acres, acreFeet] of limits) {
    let wet = 0, volume = 0;
    for (const [y, area] of areas) {
      if (y >= level) continue;
      wet += area / 43560;
      volume += (level - y) * area / 43560;
    }
    assert.ok(wet <= acres, level + ' ft, area ' + wet + ' > ' + acres);
    assert.ok(volume <= acreFeet, level + ' ft, volume ' + volume + ' > ' + acreFeet);
  }
});

// Whole-foot areas, acres from 6,115 through 6,190 ft, same Corps edition.
// Include the source photos and both displayed comparison levels as well.
const areaByFoot = [
  0, 1, 1, 2, 15, 29, 45, 61, 71, 78, 82, 85, 87, 90, 94, 97,
  102, 109, 116, 129, 147, 162, 168, 172, 177, 182, 188, 200, 219, 227, 235,
  242, 249, 258, 268, 282, 294, 304, 315, 325, 334, 343, 351, 358, 366, 374,
  384, 395, 407, 421, 439, 455, 475, 489, 503, 519, 534, 550, 564, 581, 599,
  617, 633, 649, 663, 674, 683, 690, 695, 701, 707, 719, 743, 760, 773, 786,
];

test('JB-021 JB-025 local area gains fit the reservoir between water levels', () => {
  const grid = readTrinidadTerrain(TrinidadGrid);
  const basin = readTrinidadBasin(TrinidadBasin, grid);
  const ratings = areaByFoot.map((acres, i) => [6115 + i, acres]);
  ratings.push([6164.29, 426], [6177.53, 642], [6179.62, 670], [6181.32, 686], [6182.87, 694]);
  ratings.sort(([a], [b]) => a - b);
  assert.equal(ratings.length, 81);
  const wet = new Float64Array(ratings.length);
  // Differences of two upper bounds are unreliable. Clip each triangle
  // at the actual waterline instead. The wet corner (or the remaining
  // dry corner) is similar in plan to the original along its two edges.
  forEachTriangle(grid, basin, (area, a, b, c) => {
    const low = Math.min(a, b, c), high = Math.max(a, b, c);
    const mid = a + b + c - low - high;
    for (let i = ratings.length - 1; i >= 0; i--) {
      const y = ratings[i][0] - 6120;
      if (y <= low) break;
      if (y >= high) wet[i] += area;
      else if (y <= mid) wet[i] += area * (y - low) ** 2 / ((high - low) * (mid - low));
      else wet[i] += area * (1 - (high - y) ** 2 / ((high - low) * (high - mid)));
    }
  });
  for (let i = 1; i < ratings.length; i++) {
    const gain = (wet[i] - wet[i - 1]) / 43560;
    const limit = ratings[i][1] - ratings[i - 1][1];
    assert.ok(gain >= 0 && gain <= limit,
      ratings[i - 1][0] + ' to ' + ratings[i][0] + ' ft · local gain ' + gain + ' vs ' + limit + ' acres');
  }
});

// Broad visual bands, not soundings. Compare the first half of the *relative*
// drop to avoid assuming a reference pool for the fishing chart. Measure
// northing, not distance traveled on a diagonal. See docs/TERRAIN.md.
test('JB-021 JB-025 the western shelf extends farther than the eastern break', () => {
  const grid = readTrinidadTerrain(TrinidadGrid);
  const basin = readTrinidadBasin(TrinidadBasin, grid);
  function section(east) {
    const profile = Array.from({ length: 2301 }, (_, n) => basin.surface(east * n, -n));
    const low = Math.min(...profile);
    const halfway = profile.findIndex(y => y <= (profile[0] + low) / 2);
    // Keep a broad bottom. A spike or a trench can put a single crossing
    // in the right place while failing to represent the visible slope.
    let run = 0, floor = 0;
    for (const y of profile) {
      run = y <= low + 2 ? run + 1 : 0;
      floor = Math.max(floor, run - 1); // Feet between consecutive samples.
    }
    assert.ok(floor >= 250, east + ' · narrow trough ' + floor);
    return halfway;
  }
  const west = section(-.5), north = section(0), east = section(.5);
  assert.ok(west >= 1000 && west <= 1500, 'NW ' + west);
  assert.ok(north >= 700 && north <= 1100, 'N ' + north);
  assert.ok(east >= 550 && east <= 1000, 'NE ' + east);
  assert.ok(west > Math.max(north, east) + 175);
});

test('JB-021 JB-025 both banks follow the dated shorelines and the low island separates', () => {
  const basin = readTrinidadBasin(TrinidadBasin, readTrinidadTerrain(TrinidadGrid));
  const rows = require('./shore-checks.json');
  assert.equal(rows.length, 34);
  const levels = [6164.29, 6179.62, 6182.87];
  for (const [i, level] of levels.entries()) {
    for (const side of [1, 2]) {
      const errors = rows.map(row => {
        const [x] = row, z = row[i * 2 + side];
        return Math.abs(6120 + basin.surface(x, z) - level);
      });
      const mean = errors.reduce((sum, error) => sum + error, 0) / errors.length;
      assert.ok(Math.max(...errors) < 7, level + ' · side ' + side + ' · solitary bank error');
      assert.ok(mean < 3, level + ' · side ' + side + ' · mean vertical residual ' + mean);
    }
  }
  // This east bank is far from the dry DEM mask. A distance-only
  // ceiling used to flood land that was dry on the 2019 flight.
  assert.ok(6120 + basin.surface(1380, -900) > 6182.87);
  assert.ok(6120 + basin.surface(1380, -980) < 6179.62);
  // At low water a dry island interrupts the pool. Both sides are wet.
  for (const z of [-1020, -560]) assert.ok(6120 + basin.surface(-1440, z) < levels[0]);
  const island = 6120 + basin.surface(-1440, -820);
  assert.ok(island > levels[0] && island < levels[1]);
});

test('JB-021 JB-025 dry USGS nodes survive the underwater reconstruction', () => {
  const basin = readTrinidadBasin(TrinidadBasin, readTrinidadTerrain(TrinidadGrid));
  const encoded = fs.readFileSync(path.join(__dirname, '../tools/trinidad-land.b64'), 'ascii');
  const heights = require('node:zlib').inflateSync(Buffer.from(encoded, 'base64'));
  assert.equal(heights.length, basin.nx * basin.nz * 2);
  let samples = 0;
  for (let j = 0; j < basin.nz; j++) {
    for (let i = 0; i < basin.nx; i++) {
      const h = heights.readInt16LE(2 * (j * basin.nx + i));
      if (!h) continue;
      samples++;
      assert.equal(basin.height(i, j), h / 100);
    }
  }
  assert.ok(samples > 10000);
});
