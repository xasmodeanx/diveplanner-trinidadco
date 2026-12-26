// JB-021, JB-053/054, JB-068, JB-110, JB-124, JB-136/137, JB-188/190.
// These checks describe the South Shore edition. They cannot establish access or depth.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const vm = require('node:vm');
const read = name => readFileSync(resolve(__dirname, '..', name), 'utf8');
const site = require('../src/site.js');
const gas = require('../src/gas.js');
const itinerary = require('../src/itinerary.js');
const outing = require('../src/outing.js');
const source = vm.runInNewContext(read('src/trinidad.js') + '\nTrinidad', { Site: site });
const sample = {
  date: '2027-05-08', meet: 'Practice shop', host: '', message: '', system: 'US',
  goal: 'Wildlife', profile: {},
};
const timed = {
  ...sample, time: '08:00', goal: 'Sunken tree', swim: itinerary.sample,
  profile: { depth: ['30', 'ft'], duration: ['30', 'min'], oxygen: ['21', '%'] },
};

test('JB-136 JB-190 the fixed lake pin and the independently scanned MySSI site identify South Shore', () => {
  assert.deepEqual([source.latitude, source.longitude], [37.1362093, -104.5615334]);
  assert.equal(source.siteNameSSI, 'Lake Trinidad State Park South Shore');
  assert.equal('site;' + source.siteCode, 'site;1021618');
  assert.throws(() => outing.readBuddy('site;1021618'));
  assert.equal(source.parkOffice, '719-846-6951');
  assert.equal(source.park, 'https://cpw.state.co.us/state-parks/trinidad-lake-state-park');
  const html = read('index.html');
  const staticPin = html.match(/id="meet-pin"[^>]*href="([^"]+)"/)[1].replaceAll('&amp;', '&');
  assert.equal(new URL(staticPin).searchParams.get('query'), '37.1362093,-104.5615334');
  assert.match(html, /id="static-guide"[^]*?37\.1362093, -104\.5615334[^]*?719-846-6951[^]*?911[^]*?919-684-9111/);
});

test('JB-021 JB-068 compare station pressure and both example profiles with independent controls', () => {
  assert.equal(site.altitudeFt, 6178);
  assert.deepEqual([...source.standard.profile.altitude], ['6178', 'ft']);
  const standard = 1.01325 * (1 - (0.0065 * 6177.53 * .3048) / 288.15) ** 5.25588;
  assert.equal(site.stationBar, Math.round(standard * 100) / 100);
  for (const [feet, litres, bar] of [[45, 896.97, 124.26], [60, 1090.62, 107.91]]) {
    const result = gas.example({ feet, oxygen: 21, stationBar: site.stationBar });
    assert.ok(Math.abs(result.usedL - litres) < .005);
    assert.ok(Math.abs(result.cylinders[0].finish - bar) < .005);
  }
  assert.match(source.safety(false), /descent point.*white diagonal stripe.*identifiable from at least 100 yards.*within 100 feet.*at least 100 feet.*dam outlet structures/);
  assert.match(source.safety(true), /identifiable from at least 91\.44 metres.*within 30\.48 metres.*at least 30\.48 metres/);
});

// The predecessor used the same goals for wildlife and shore visits, but
// did not identify the lake. Test a complete, undamaged earlier envelope.
function envelope(input, destination) {
  const [prefix, body] = outing.encode(input).split('.');
  const [, ...values] = JSON.parse(Buffer.from(body, 'base64url'));
  if (destination) values.unshift(destination);
  const data = Buffer.from(JSON.stringify(values)).toString('base64url');
  let sum = 2166136261;
  for (const c of data) sum = Math.imul(sum ^ c.charCodeAt(0), 16777619);
  return [prefix, data, (sum >>> 0).toString(36)].join('.');
}
test('JB-054 JB-188 a retired or foreign lake cannot adopt Trinidad geography through a shared goal', () => {
  for (const id of [source.id, site.id, outing.destination, itinerary.destination]) assert.equal(id, 'trinidad-co');
  const previous = { ...timed, swim: [20, 80, 50, 80, 20, 30, 20, 9144000, 13716000, 4572000],
    profile: { ...timed.profile, depth: ['45', 'ft'] } };
  assert.match(outing.describe(outing.decode(outing.encode(previous))), /10:00 · Begin the bottom leg · 45 ft/);
  for (const e of [sample, { ...sample, time: '11:00' }, timed, previous]) {
    const link = outing.encode(e);
    assert.equal(outing.encode(outing.decode(link)), link);
    assert.equal(link, envelope(e, 'trinidad-co'));
    for (const destination of [null, 'another-lake'])
      assert.throws(() => outing.decode(envelope(e, destination)), /different site/);
  }
});

test('JB-053 JB-110 a stale timed itinerary cannot supply foreign labels', () => {
  const stale = vm.runInNewContext(read('src/outing.js') + '\nOuting', {
    Itinerary: { ...itinerary, destination: undefined },
    structuredClone, atob, btoa, TextEncoder, TextDecoder,
  });
  assert.throws(() => stale.decode(outing.encode(timed)), /Timed swim unavailable/);
  assert.throws(() => stale.timeline(timed.swim, 'US'), /Timed swim unavailable/);
  const proposal = outing.describe(outing.decode(outing.encode(timed)));
  assert.match(proposal, /Confirm the route and available depth/);
  assert.match(proposal, /10:00 · Begin the bottom leg · 30 ft/);
  assert.doesNotMatch(proposal, /Circle the tree|Follow the shelf/);
});

test('JB-079 JB-108 replay advances north to the right, east down and stays within the drawing', () => {
  const project = site.replay;
  assert.deepEqual(project.point({x: 0, z: 0}), [19, 62]);
  for (const mark of [site.snag, site.shelf, site.garden]) {
    const [u, v] = project.point(mark);
    assert.equal(u > 19, mark.z < 0);
    assert.equal(v > 62, mark.x > 0);
  }
  for (let step = 0; step <= 1000; step++) {
    const [x, , z] = site.position(step / 1000);
    const [u, v] = project.point({x, z}).map(n => 3 * n);
    assert.ok(u > 0 && u < 720 && v > 0 && v < 320);
    const [east, south] = project.local(u, v);
    assert.ok(Math.hypot(x - east, z - south) < 1e-7);
  }
});
