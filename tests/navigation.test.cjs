const test = require('node:test');
const assert = require('node:assert/strict');
const Site = require('../src/site.js');
const Buddy = require('../src/instrument.js');
const O = require('../src/outing.js');
require('../src/world.js');

test('JB-116 span, true north, correction, cycle and reverse wrap', () => {
  const a = { x: 0, y: 0, z: 0 };
  const leg = (x, y, z, north = 0, add = 0, length = 5) => DiveWorld.leg(a, { x, y, z }, north, add, length);
  assert.deepEqual(leg(30, 0, -40), { feet: 50, cycles: 10, out: 37, back: 217 });
  assert.equal(leg(30, 12, -40).feet, Math.hypot(50, 12));
  assert.equal(leg(1, 0, 0, Math.PI / 2, -1).out, 359);
  assert.equal(leg(1, 0, 0, 0, 90).back, 0);
  assert.equal(leg(0, 20, 0).out, null);
  assert.throws(() => leg(10, 0, 1, 0, 0, 0));
});
test('JB-118 submerged track, stop, gas, oxygen, seek, caps and unit display', () => {
  for (const level of [6170, 6177.53, 6190]) {
    const { sample } = Buddy.build(level);
    const stop = Site.stopAt(level);
    const begin = sample(stop),
      end = sample(stop, 180);
    assert.ok(Math.abs(begin.metres - 4.572) < 1e-6);
    assert.ok(Math.abs(begin.ata - (0.21 * (0.81 + 4.572 * 0.0980665)) / 1.01325) < 1e-7);
    assert.ok(Math.abs((begin.remainingBar - end.remainingBar) / 0.06894757293168 - 91.79467) < 0.01);
    assert.equal(end.seconds - begin.seconds, 180);
    assert.ok(sample(stop + 0.000001).remainingBar < end.remainingBar);
    assert.equal(sample(1).seconds, 1830);
    assert.ok(Math.abs(sample(0).metres - 4 * 0.3048) < 1e-7);
    assert.deepEqual(sample(stop), begin);
    assert.equal(Buddy.screen(sample(0), false)[1], '3000 psi');
    assert.equal(Buddy.screen(sample(0), true)[1], '207 bar');
    assert.throws(() => sample(2));
    assert.throws(() => sample(stop, -1));
  }
  assert.equal(Buddy.clock(0.58, 0.9, 0), 957);
  const reference = Buddy.build(6177.53);
  // Independently integrate 27.5 min of travel and 3 min at 15 ft.
  // Freshwater, 18 L/min, 77.4 ft³ at 3,000 psi. This exercises the
  // example trajectory only, independently of a visitor’s plan.
  let feet = 0;
  for (let i = 0; i < 40000; i++) feet += 57.53 - Site.position((i + .5) / 40000)[1];
  const metreMinutes = (27.5 * feet / 40000 + 15 * 3) * .3048;
  const litres = 18 * (.81 * 30.5 + metreMinutes * .0980665) / 1.01325;
  const expected = 3000 * (1 - litres / (77.4 * 28.316846592));
  assert.ok(Math.abs(expected - 1980.400) < .01);
  assert.ok(Math.abs(reference.sample(1).remainingBar / .06894757293168 - expected) < .01);
  const s = reference.sample(0.36);
  assert.equal(s.ndl.status, 'capped');
  assert.equal(Buddy.screen(s, false)[2], 'NDL ≥99 min');
  assert.equal(reference.sample(.5).ndl.status, 'capped');
  assert.equal(Buddy.build(6190).sample(.5).ndl.minutes, 86);
  assert.equal(Buddy.screen({ ...s, ndl: { status: 'outside' } }, false)[2], 'NDL Limit exceeded');
  assert.equal(Buddy.screen({ ...s, ndl: { status: 'boundary', minutes: 0 } }, true)[2], 'NDL 0 min');
});
test('JB-188 old plan fragments cannot opt a visitor into Pro', () => {
  assert.throws(() => O.decode('#first=Ada&pro=1'));
});
