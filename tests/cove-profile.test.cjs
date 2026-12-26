const test = require('node:test');
const assert = require('node:assert/strict');
const D = require('../src/profile.js');
const S = require('../src/site.js');
const C = require('../src/cove.js');
const near = (x, y, tol = 1e-7) => assert.ok(Math.abs(x - y) < tol, x + ' expected ' + y);
const build = (minutes) => C.compile(minutes, 21, 0.81, D.examplePair());

test('JB-078 total includes both surface transitions, the loop and exactly one stop', () => {
  for (const duration of [20, 20.05, 23.5, 30, 44.75, 45]) {
    const p = build(duration);
    assert.equal(p.end, duration);
    assert.ok(p.points.length <= 512);
    for (const min of [0, duration]) {
      const f = p.at(min);
      near(f.metres, 0);
      near(f.x, -158);
      near(f.z, -285);
    }
    const holds = p.stages.filter((s) => s.kind === 'hold');
    assert.equal(holds.length, 1);
    near(holds[0].t, 0.873807698834);
    const start = holds[0].min;
    assert.ok(start > duration / 2 && start < duration - 6);
    assert.equal(p.stages[9].min - start, 3);
    const a = p.at(start), b = p.at(start + 3);
    for (const min of [start, start + 1, start + 3]) {
      const f = p.at(min);
      near(f.x, a.x);
      near(f.z, a.z);
      near(f.metres, 4.572);
      near(f.oxygenAta, 0.2608, 0.0005);
    }
    near(b.divers[0].usedL - a.divers[0].usedL, 67.06286, 0.0001);
    near(a.divers[1].remainingBar - b.divers[1].remainingBar, 6.795144, 0.00001);
    assert.ok(p.at(start - .01).metres > 4.572 && p.at(start + 3.01).metres < 4.572);
    const begin = p.stages[4].min;
    near(p.stages[5].min - begin, 5);
    near(p.at(begin + 2.5).z, -1007.5);
    near(p.at(begin + 2.5).metres / 0.3048, 27.76835, 0.01);
    near(Math.max(...p.track.map((v) => v.feet)), 27.88);
  }
});
test('JB-078 integrate an independent high resolution reference over the original curve', () => {
  const p = build(30);
  const stations = [
    [0, 0],
    [1, 0],
    [564 / 60, 0.14],
    [610 / 60, 0.245],
    [11, 0.36],
    [16, 0.64],
    [1010 / 60, 0.755],
    [1056 / 60, 0.86],
    [1081 / 60, 0.873807698834],
    [1261 / 60, 0.873807698834],
    [29, 1],
    [30, 1],
  ];
  let area = 0;
  for (let i = 1; i < stations.length; i++) {
    const [a, t] = stations[i - 1],
      [b, u] = stations[i];
    // Independent dense chord integration. The rendered spline is
    // sampled on a different partition, never via S.distances.
    const n = 5000;
    const points = Array.from({ length: n + 1 }, (_, j) => S.position(t + (u - t) * j / n));
    const lengths = points.slice(1).map(([x, , z], j) => t === u ? 1 :
      Math.hypot(x - points[j][0], z - points[j][2]));
    const distance = lengths.reduce((sum, d) => sum + d, 0);
    let travelled = 0;
    for (let j = 0; j < n; j++) {
      const dt = lengths[j] / distance;
      const f = travelled + dt / 2;
      const [x, y, z] = S.position(t + (u - t) * (j + .5) / n);
      const depth = (57.53 - y) * (i === 1 ? f : i === stations.length - 1 ? 1 - f : 1);
      area += depth * (b - a) * dt;
      if (j % 40 === 0) {
        const frame = p.at(a + (b - a) * f);
        near(frame.metres / 0.3048, depth, 0.015);
        near(frame.x, x, 0.03);
        near(frame.z, z, 0.03);
      }
      travelled += dt;
    }
    const demand = (18 * (0.81 * b + area * 0.3048 * 0.0980665)) / 1.01325;
    for (const diver of p.at(b).divers) near(diver.usedL, demand, 0.04);
  }
});
test('JB-079 every diver shares a single cursor and seeks backwards without drift', () => {
  const team = D.examplePair();
  team[1].rate.litresMin = 36;
  const p = C.compile(30, 32, 1.01325, team);
  const original = p.at(564 / 60);
  for (const min of [4, 10, 15, 22, 27.99, 30, 0, 4]) {
    const f = p.at(min);
    near(f.divers[1].usedL, 2 * f.divers[0].usedL);
    near(f.metres, build(30).at(min).metres);
  }
  near(original.x, p.at(1056 / 60).x);
  near(original.z, p.at(1056 / 60).z);
  assert.ok(original.divers[0].remainingBar > p.at(1056 / 60).divers[0].remainingBar);
  assert.deepEqual(p.at(564 / 60), original);
});
test('JB-080 constraints belong to the example only, no silent rounding or coercion', () => {
  for (const min of [19.99, 45.01, 20.001, 0, NaN, null, '30', Infinity]) assert.throws(() => build(min));
  assert.throws(() => build(30).at(31));
  assert.throws(() => C.compile(30, 21, 0.81, []));
  assert.equal(D.example('wall', 21, 0.81).end, 23);
});
