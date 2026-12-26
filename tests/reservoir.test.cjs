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
  const xyz = [], indices = [];
  const cols = 1 + (grid.x1 - grid.x0) / 2.5;
  for (let z = grid.z0; z <= grid.z1; z += 2.5) {
    for (let x = grid.x0; x <= grid.x1; x += 2.5) {
      const k = xyz.length;
      const y = grid.bed(x, z);
      xyz.push(x, y, z);
      if (x === grid.x0 || z === grid.z0) continue;
      const b = xyz[k - 3 * cols + 1], c = xyz[k - 2];
      worst(3.125, xyz[k - 3 * cols - 2], b, c);
      worst(3.125, y, b, c);
    }
  }
  basin.extend(xyz, indices, [], cols);
  for (let i = 0; i < indices.length; i += 3) {
    const a = 3 * indices[i], b = 3 * indices[i + 1], c = 3 * indices[i + 2];
    const area = Math.abs((xyz[b] - xyz[a]) * (xyz[c + 2] - xyz[a + 2])
      - (xyz[c] - xyz[a]) * (xyz[b + 2] - xyz[a + 2])) / 2;
    worst(area, xyz[a + 1], xyz[b + 1], xyz[c + 1]);
  }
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
