const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const O = require('../src/outing.js');
const Site = globalThis.Site = require('../src/site.js');
const old = require('./retired-links.json');
const sample = {
  date: '2027-05-15',
  host: 'Example guest leader',
  message: 'Meet in place A',
  meet: 'A',
  goal: O.goals[1],
  system: 'SI',
  profile: { altitude: ['0', 'm'], depth: ['14.2', 'm'] },
};
test('V01 V02 V05 dated, bounded and explicit fields only', () => {
  const edition = { ...sample, message: 'Cañon · 🐟', notes: 'Never sent', email: 'unshared', profile: {} };
  const got = O.decode(O.encode(edition));
  assert.deepEqual(got, O.edition(edition));
  assert.equal(got.notes, undefined);
  assert.equal(got.email, undefined);
  assert.match(O.describe(got), /2027-05-15/);
  assert.doesNotMatch(O.describe(got), /Depth limit/);
});
test('JB-188 retired notices and original query fragments fail closed', () => {
  for (const fixture of Object.values(old)) assert.throws(() => O.decode(fixture));
  assert.throws(() => O.decode('#first=Ada&pro=1'));
});
test('V12 conversions retain entered metric, original precision and zero', () => {
  const p = O.decode(O.encode(sample)).profile;
  assert.deepEqual(p, sample.profile);
  assert.ok(Math.abs(Number(O.display(p.depth, 'ft')) - 46.5879265) < 0.00001);
  assert.equal(O.display(p.altitude, 'ft'), '0');
  assert.equal(O.display(p.depth, 'm'), '14.2');
  assert.ok(Math.abs(Number(O.display(['1000', 'psi'], 'bar')) - 68.947573) < 0.00001);
  const q = { start: ['200.000001', 'bar'], turn: ['200', 'bar'], reserve: ['199.999999', 'bar'] };
  assert.equal(O.issue(q), '');
  const numbers = O.rows(q, 'US').map((s) => Number(s.split(' ')[2]));
  assert.ok(numbers[0] > numbers[1] && numbers[1] > numbers[2]);
  assert.match(O.rows(q, 'US')[0], /200.000001 bar/);
});
test('V13 unsupported, truncated, contradictory and incomplete inputs fail as a whole', () => {
  for (const hash of [
    '#depth=65&gas=32',
    '#jb2=ABC',
    '#jb1=Z',
    '#jb1=' + 'x'.repeat(2601),
    O.encode(sample).slice(0, -1),
  ])
    assert.throws(() => O.decode(hash));
  for (const p of [
    { '': ['10', 'ft'] },
    { bogus: ['10', 'm'] },
    { depth: ['1.1.', 'm'] },
    { depth: ['0', 'ft'] },
    { depth: ['4', 'min'] },
    { depth: ['1', 'ft', 'extra'] },
    { oxygen: ['101', '%'] },
    { reserve: ['3000', 'psi'], start: ['100', 'bar'] },
  ]) {
    assert.ok(O.issue(p));
    assert.throws(() => O.encode({ ...sample, profile: p }));
  }
  for (const patch of [
    { date: '2027-02-29' },
    { status: 'Final' },
    { profile: null },
    { host: 'A'.repeat(41) },
    { message: 'a\nb' },
  ]) {
    assert.throws(() => O.encode({ ...sample, ...patch }));
  }
  const raw =
    '#jb1=' + Buffer.from(JSON.stringify({ ...sample, private: 'unexpected' })).toString('base64url');
  assert.throws(() => O.decode(raw));
});
require('../src/grid.js');
require('../src/basin.js');
require('../src/terrain.js');
require('../src/snag.js');
const terrain = readTrinidadTerrain(TrinidadGrid, Site.snag);
const basin = readTrinidadBasin(TrinidadBasin, terrain);
test('V21 V25 Trinidad tile, origin, interpolation and invalid inputs', () => {
  assert.equal(Site.matchesTerrain(readTrinidadTerrain), true);
  assert.equal(Site.matchesTerrain(readTrinidadTerrain, { terrainEdition: 2 }), false);
  assert.equal(Site.matchesTerrain(undefined), false);
  // Older shells only check the site ID, and their map can pass both
  // new tiles to a new reader while still drawing the old route.
  const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
  const document = { getElementById: () => ({ textContent: 'Trinidad 2' }) };
  assert.equal(vm.runInNewContext(read('src/site.js') + '\nSite.id', { document }), null);
  const stale = { Site: { id: 'trinidad-co' }, TrinidadGrid, atob };
  assert.throws(() => vm.runInNewContext(read('src/terrain.js') + '\nreadTrinidadTerrain(TrinidadGrid)', stale),
    /Unexpected route edition/);
  // JB-188. Even a working older decoder must never start a new scene
  // on an earlier route. The former controller cannot stop its frame loop.
  const cached = {
    Site: { id: 'trinidad-co' },
    TrinidadGrid,
    readTrinidadTerrain() { throw Error('Already started loading the map'); },
  };
  assert.throws(() => vm.runInNewContext(read('src/scene.js') + '\ncreateScene()', cached),
    /Unexpected scene edition/);
  const { x0, z0, x1, z1, bed, surface } = terrain;
  assert.equal(x0, -540);
  assert.equal(z0, -1180);
  assert.equal(x1 - x0, 1100);
  assert.equal(z1 - z0, 1520);
  const bytes = Buffer.from(TrinidadGrid.heights, 'base64');
  assert.equal(
    require('node:crypto').createHash('sha256').update(bytes).digest('hex'),
    '8b29f072f516e5ae327599da53f70fd3827ac0c78dd589d2df950d41b372d206',
  );
  // The pin sits on the gravel at the reference level, underwater at the dated level.
  assert.ok(surface(0, 0) > 57.53 && surface(0, 0) < 61.32);
  for (let row = 0; row < 305; row++)
    for (let col = 0; col < 221; col++) {
      const x = x0 + 5 * col,
        z = z0 + 5 * row;
      const expected = bytes.readInt16LE((row * 221 + col) * 2) / 100;
      assert.ok(Math.abs(bed(x, z) - expected) < 1e-6);
      assert.ok(Math.abs(surface(x, z) - expected) < 1e-6);
    }
  assert.equal(bed(x0 + 2.5, z0), (bed(x0, z0) + bed(x0 + 5, z0)) / 2);
  // The two landmarks share the rendered surface, including off-node positions.
  assert.ok(Math.abs(surface(Site.snag.x, Site.snag.z) - 22.458) < 1e-6);
  assert.ok(Math.abs(surface(Site.shelf.x, Site.shelf.z) - 35.847) < 1e-6);
  for (const patch of [
    { nx: 0 },
    { x: x0 + 0.2 },
    { z: z0 + 0.2 },
    { z: NaN },
    { heights: '' },
    { heights: 'A' + TrinidadGrid.heights.slice(1) },
  ])
    assert.throws(() => readTrinidadTerrain({ ...TrinidadGrid, ...patch }, Site.snag));
});
function swimLedges() {
  const T = require('../vendor/three.min.js');
  require('../src/ledges.js');
  return createLedges(T, terrain, new T.MeshBasicMaterial({ side: T.DoubleSide }));
}
test('V09 V10 V25 sample camera above the floor and outside the reconstructed snag', () => {
  const ledges = swimLedges();
  const { min, max, reference, origin } = Site.level;
  for (const pool of [min, 6173.02, 6176.29, reference, Site.level.comparison, max]) {
    assert.deepEqual(Site.position(0, pool), Site.position(1, pool));
    for (let i = 0; i <= 1000; i++) {
      const [x, y, z] = Site.position(i / 1000, pool);
      assert.ok(pool - origin - y > 3 && Math.hypot(x - Site.snag.x, z - Site.snag.z) > 14, 'camera ' + i);
      for (let a = -5; a <= 5; a++)
        for (let b = -5; b <= 5; b++) {
          assert.ok(y - terrain.surface(x + a, z + b) > 3, 'floor at ' + i);
          assert.ok(y - ledges.top(x + a, z + b) > 3, 'rock at ' + [pool, i]);
        }
    }
  }
});
test('V21 V25 visual model contact and sensitivity, independent of the reported dive depth', () => {
  const T = require('../vendor/three.min.js');
  const model = buildSnag(T, { uniforms: {}, lamp: '' }, terrain.surface, Site.snag);
  model.updateMatrixWorld(true);
  const mesh = model.children[0],
    vertices = mesh.geometry.getAttribute('position');
  let gap = Infinity,
    high = -Infinity;
  for (let i = 0; i < vertices.count; i++) {
    const { x, y, z } = new T.Vector3().fromBufferAttribute(vertices, i).applyMatrix4(mesh.matrixWorld);
    gap = Math.min(gap, y - terrain.surface(x, z));
    high = Math.max(high, y);
    assert.ok(Math.hypot(x - Site.snag.x, z - Site.snag.z) < 14);
  }
  assert.ok(gap > -1.6 && gap < -1.45, 'roots enter the sediment');
  const depth = Site.level.reference - Site.level.origin - high;
  assert.ok(Math.abs(depth - 20.274) < .01, 'reassess the illustrated tree if changing the pose');
});
test('V17 static assets and scripts are local and parse independently', () => {
  const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
  const html = read('index.html');
  for (const [, file] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (file.startsWith('#')) assert.ok(html.includes(' id="' + file.slice(1) + '"'));
    else if (file.startsWith('tel:')) assert.ok(['tel:911', 'tel:+19196849111', 'tel:+17198466951'].includes(file));
    else if (!file.startsWith('https:')) assert.ok(read(file.replace(/\?v=Trinidad4$/, '')));
  }
  for (const file of [
    'src/app.js',
    'src/scene.js',
    'src/crew.js',
    'src/journey.js',
    'src/site.js',
    'src/buddy.js',
    'src/outing.js',
    'vendor/icons.js',
    'vendor/OrbitControls.js',
    'vendor/three.min.js',
  ])
    new vm.Script(read(file));
  assert.doesNotMatch(html, /<script src="https:|Safe Rec Profile|within NDL|INSTA-FAIL|ready to dive/i);
  const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), (m) => m[1]);
  assert.equal(new Set(ids).size, ids.length);
});

require('../src/geography.js');
require('../src/shore.js');
const geography = TrinidadGeography;
test('V30 road, group pin and distinct wet and dry landmarks agree in world feet', () => {
  const T = (global.THREE = require('../vendor/three.min.js'));
  const scene = new T.Scene();
  const drive = createShore(scene, terrain, geography, basin);
  drive(0);
  scene.updateMatrixWorld(true);
  for (const kind of ['Wagon', 'Pickup']) {
    const vehicle = scene.getObjectByName(kind);
    const body = vehicle.children[0];
    body.geometry.computeBoundingBox();
    const size = body.geometry.boundingBox.getSize(new T.Vector3()).multiply(vehicle.scale);
    assert.ok(size.z > 15 && size.z < 18 && size.y > 5 && size.y < 7 && size.x > 6 && size.x < 8, kind);
  }
  const marks = geography.landmarks(terrain, Site, Site.level.reference);
  assert.equal(Site.stops[0][3], 'parking');
  assert.equal(Site.stops[5][3], 'wall');
  assert.ok(terrain.surface(marks.wall.x, marks.wall.z) + 3 < Site.level.min - Site.level.origin);
  const tip = terrain.surface(marks.bluff.x, marks.bluff.z) + Site.level.origin;
  assert.ok(tip > Site.level.reference && tip < Site.level.comparison);
  assert.equal(Site.stops[1][3], 'inlet');
  assert.equal(Site.stops[2][3], 'bluff');
  // Independent controls from the original coordinate projection and
  // the USGS image. Check rendered geometry, including parent transforms.
  const close = (name, x, z, max) => {
    const feature = scene.getObjectByName(name);
    const pos = feature.geometry.getAttribute('position');
    let gap = Infinity;
    for (let i = 0; i < pos.count; i++) {
      const q = new T.Vector3().fromBufferAttribute(pos, i).applyMatrix4(feature.matrixWorld);
      gap = Math.min(gap, Math.hypot(q.x - x, q.z - z));
    }
    assert.ok(gap <= max, name + ' missed control by ' + gap);
  };
  for (const [x, z] of [[-605, 166], [-405, 167], [0, 176], [708, 195]])
    close('South Shore road', x, z, 5);
  assert.deepEqual(marks.parking, {x: 0, z: 0});
  assert.ok(Math.hypot(marks.inlet.x, marks.inlet.z) > 70 && Math.hypot(marks.inlet.x, marks.inlet.z) < 80);
  assert.equal(geography.north, 0);
  // A displacement of the road independent of the pin must fail the control.
  scene.getObjectByName('South Shore road').position.z += 230;
  scene.updateMatrixWorld(true);
  assert.throws(() => close('South Shore road', 0, 176, 5), /missed control/);
});
test('V30 inlet follows the shoreline while the pin, point and tree stay fixed', () => {
  const { min, max, origin, reference } = Site.level;
  let last = -Infinity;
  for (let n = min * 100; n <= max * 100; n++) {
    const pool = n / 100;
    const { parking, inlet, bluff, snag } = geography.landmarks(terrain, Site, pool);
    const shots = geography.approach(terrain, pool - origin, inlet);
    const [x, , z] = shots.entry[0];
    const distance = Math.hypot(x - inlet.x, z - inlet.z);
    // At Low the shallow flat extends 461 ft from the moving shore.
    // The first one-foot step with enough water sets the scenic camera.
    assert.ok(distance >= 20 && distance < (pool < 6173 ? 461.001 : 425));
    if (pool === min) assert.ok(Math.abs(distance - 461) < 1e-6);
    const priorX = x - (x - inlet.x) / distance;
    const priorZ = z - (z - inlet.z) / distance;
    assert.ok(pool - origin - terrain.surface(priorX, priorZ) < 9.3 + 1e-8);
    assert.ok(pool - origin - terrain.surface(x, z) >= 9.3 - 1e-8);
    const [sx, sy, sz] = shots.descent[0];
    assert.ok(sy - terrain.surface(sx, sz) > 4);
    assert.deepEqual(shots.back[0], shots.entry[0]);
    assert.equal(shots.back[1][0], inlet.x);
    assert.equal(shots.back[1][2], inlet.z);
    assert.ok(Math.abs(terrain.surface(inlet.x, inlet.z) + origin - pool) < 1e-6);
    assert.ok(inlet.z >= last - .001);
    last = inlet.z;
    assert.deepEqual(parking, { x: 0, z: 0 });
    assert.deepEqual(bluff, { x: 105, z: -86 });
    assert.deepEqual(snag, { x: 38, z: -988 });
    if (pool === reference) assert.ok(Math.hypot(inlet.x + 72.396, inlet.z - 25.625) < .01);
  }
});

require('../src/habitat.js');
require('../src/scenery.js');
require('../src/lake.js');
test('V32 vegetation has complete colors and stays off roads, parking and trails', () => {
  const T = (global.THREE = require('../vendor/three.min.js'));
  const scene = new T.Scene();
  createShore(scene, terrain, geography, basin);
  const { treesLayerGroup } = createScenery(scene, terrain, geography, basin);
  scene.updateMatrixWorld(true);
  // Sample the actual draped meshes, independent of the placement filter.
  const pavement = [];
  scene.traverse((obj) => {
    if (!['South Shore road', 'Gravel shoulders', 'Gravel spur'].includes(obj.name)) return;
    const points = obj.geometry.attributes.position;
    for (let i = 0; i < points.count; i++) pavement.push([points.getX(i), points.getZ(i)]);
  });
  assert.ok(pavement.length > 1000);
  for (const mesh of treesLayerGroup.children) {
    assert.ok(mesh.count > 0 && mesh.instanceColor.count >= mesh.count, mesh.name + ' color coverage');
    const matrix = new T.Matrix4();
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, matrix);
      matrix.premultiply(mesh.matrixWorld);
      const { x, y, z } = new T.Vector3().setFromMatrixPosition(matrix);
      if (mesh.name === 'Driftwood at South Shore') assert.ok(y > Site.level.reference - Site.level.origin);
      else assert.ok(y > Site.level.max - Site.level.origin);
      if (mesh.name === 'Plant shade') continue;
      const r = matrix.getMaxScaleOnAxis();
      assert.ok(
        !pavement.some(([a, b]) => Math.abs(x - a) < r && (x - a) ** 2 + (z - b) ** 2 < r * r),
        mesh.name + ' obstructs a traced feature',
      );
    }
  }
});
test('V32 fish size, motion and clearance use world feet', () => {
  const T = (global.THREE = require('../vendor/three.min.js'));
  const { animals, update } = createScenery(new T.Scene(), terrain, geography);
  const fish = animals.getObjectByName('Catfish');
  const pool = Site.level.min - Site.level.origin;
  update(0, pool);
  const size = new T.Box3().setFromObject(fish).getSize(new T.Vector3());
  assert.ok(size.x > 1.56 && size.x < 2.01, 'illustrative catfish includes whiskers and forked tail');
  const start = fish.position.clone();
  for (let i = 0; i < 160; i++) {
    update(i / 4, pool);
    animals.updateMatrixWorld(true);
    for (const animal of animals.children) {
      const { x, y, z } = animal.getWorldPosition(new T.Vector3());
      assert.ok(y + 2 < pool && y - (animal === fish ? .14 : animal.name === 'Walleye' ? 1 : 2) > terrain.surface(x, z));
    }
  }
  assert.ok(fish.position.distanceTo(start) < 0.1);
  let barbel;
  fish.traverse((o) => {
    if (o.geometry?.type === 'TubeGeometry') barbel = o;
  });
  assert.ok(barbel, 'catfish has a barbel');
  const prior = barbel.rotation.z;
  update(1, pool, 'fish', 1);
  assert.notEqual(barbel.rotation.z, prior);
  update(2, pool, 'away', 2);
  assert.ok(fish.position.distanceTo(start) > 1);
  update(3, pool, 'return', 3);
  assert.equal(fish.visible, false);
  update(0, pool);
  assert.deepEqual(fish.position, start);
});
test('V33 suspended particles require submerged lake viewing and respect the current level', () => {
  const T = require('../vendor/three.min.js');
  const scene = new T.Scene(),
    lake = createLake(T, scene, terrain, Site, basin);
  const dust = scene.getObjectByName('Suspended particles');
  assert.ok(dust.geometry.attributes.position.count > 0);
  for (const mode of [0, 1, 2]) {
    for (const [first, close] of [
      [true, false],
      [false, true],
      [false, false],
    ]) {
      lake.light(mode, false, first, close);
      for (const level of [Site.level.min, Site.level.reference, Site.level.max]) {
        lake.pool(level);
        for (const offset of [-1, 0, 1]) {
          lake.update(0, level - Site.level.origin + offset);
          assert.equal(dust.visible, mode === 1 && (first || close) && offset < 0);
        }
      }
    }
  }
});

test('JB-172 the reverse water surface follows pool level without covering cutaway or surface views', () => {
  const T = require('../vendor/three.min.js');
  const scene = new T.Scene();
  const lake = createLake(T, scene, terrain, Site, basin);
  const below = scene.getObjectByName('Water from below');
  assert.equal(below.material.side, T.BackSide);
  for (const level of [Site.level.min, Site.level.reference, Site.level.max]) {
    lake.pool(level);
    const y = level - Site.level.origin;
    for (const mode of [0, 1, 2]) {
      for (const dark of [false, true]) {
        lake.light(mode, !dark, true, false, true, dark);
        lake.update(1, y - 5);
        assert.equal(below.visible, mode !== 2);
        if (below.visible) assert.equal(below.position.y, y);
        assert.equal(below.material.uniforms.dark.value, Number(dark));
        lake.update(2, y);
        assert.equal(below.visible, false);
        lake.update(3, y + 2);
        assert.equal(below.visible, false);
      }
    }
  }
});

const createSession = require('../src/session.js');
test('V27 V29 a pending write belongs to one immutable edition', async () => {
  const session = createSession(O);
  const draft = structuredClone(sample);
  session.activate(draft, 'Your preview');
  const a = session.active;
  draft.profile.depth[0] = '99';
  assert.equal(a.edition.profile.depth[0], '14.2');
  assert.ok(Object.isFrozen(a.edition.profile.depth));
  let release;
  const first = session.copy(a, () => new Promise((ok) => (release = ok)));
  session.activate({ ...draft, status: 'Canceled' }, 'Your preview');
  const b = session.active;
  assert.equal(session.pending, a);
  let calls = 0;
  assert.equal(await session.copy(b, () => calls++), 'blocked');
  assert.equal(calls, 0);
  release();
  assert.equal(await first, 'copied');
  assert.equal(await session.copy(a, () => calls++), 'blocked');
  assert.equal(
    await session.copy(b, () => {
      throw Error('unavailable');
    }),
    'manual',
  );
  assert.equal(await session.copy(b, () => calls++), 'copied');
  assert.equal(calls, 1);
  assert.match(O.describe(a.edition), /2027-05-15/);
});
test('V12 V28 displayed decimals can be entered again without changing a stored proposal', () => {
  for (const [key, unit, system] of [
    ['depth', 'ft', 'SI'],
    ['depth', 'm', 'US'],
    ['start', 'psi', 'SI'],
    ['start', 'bar', 'US'],
  ]) {
    const target = O.unit(key, system);
    for (const raw of ['0.000001', '0.000002', '1', '14.2', '200', '9999999.999999']) {
      const q = [raw, unit];
      const visible = O.display(q, target);
      assert.ok(Number(visible) > 0 && !visible.includes('e'));
      assert.deepEqual(O.quantity(key, visible, system, q), q);
      const reentered = O.quantity(key, visible, system);
      assert.equal(O.issue({ [key]: reentered }), '', visible);
      assert.equal(O.display(reentered, target), visible);
    }
  }
  assert.equal(O.display(['1', 'ft'], 'm'), '0.3048');
  assert.equal(O.display(['1', 'bar'], 'psi'), '14.503774');
  assert.ok(O.issue({ depth: O.quantity('depth', '1.', 'US') }));
});
test('V36 guide names the expected cameras, seven plates and five optional discoveries', () => {
  const { spots, stories } = require('../src/field.js');
  const stops = (pages) => pages.map((entry) => Site.stops[entry.stop][3]);
  assert.deepEqual(stops(spots), ['snag', 'rocks', 'wall', 'rocks', 'inlet', 'parking', 'inlet']);
  assert.deepEqual(stops(stories), ['bluff', 'inlet', 'parking', 'snag']);
  assert.deepEqual(
    spots.map((entry) => entry.art),
    [0, 1, 2, 3, 4, 5, 6],
  );
  assert.ok(spots.every((entry) => !entry.clue && !entry.reveal));
  assert.ok(stories.every((entry) => !entry.source || entry.text.includes(entry.source[0])));
  assert.match(stories.at(-1).text, /farther west.*part of our story/i);
  for (const entry of [...spots, ...stories]) {
    assert.ok(entry.title && entry.text && spots[entry.art]);
    if (entry.source)
      assert.ok(['www.spa.usace.army.mil', 'cpw.state.co.us', 'prd-tnm.s3.amazonaws.com'].includes(new URL(entry.source[1]).hostname));
  }
});

test('V39 all tour voices have neutral alternatives and the sprite contains only pixel data', () => {
  assert.equal(Site.stops.length, 7);
  for (const [, , neutral, , , line] of Site.stops) {
    assert.ok(neutral && line && neutral !== line);
    assert.doesNotMatch(line, /https?:|@|\d+\s*(?:ft|ffw|psi|bar)\b/i);
  }
  const art = fs.readFileSync(path.join(__dirname, '../assets/bubbles.webp'));
  assert.equal(art.toString('ascii', 0, 4), 'RIFF');
  assert.equal(art.toString('ascii', 8, 16), 'WEBPVP8L');
  const size = art.readUInt32LE(16);
  assert.equal(20 + size + (size % 2), art.length);
  assert.equal(art.readUInt32LE(4) + 8, art.length);
});

test('V45 remembered daylight is bounded, monotonic and separate from route depth', () => {
  assert.equal(Site.daylight(-1), 1);
  assert.equal(Site.daylight(0), 1);
  assert.equal(Site.daylight(NaN), 1);
  assert.ok(Site.daylight(45) > 0.1 && Site.daylight(45) < 0.25);
  assert.equal(Site.daylight(60), 0);
  assert.equal(Site.daylight(66), 0);
  for (let d = 1; d <= 60; d++) assert.ok(Site.daylight(d) < Site.daylight(d - 1));
  const { reference, origin, max } = Site.level;
  const deepest = (pool) =>
    Math.max(...Array.from({ length: 1001 }, (_, i) => pool - origin - Site.position(i / 1000, pool)[1]));
  assert.ok(Math.abs(deepest(reference) - 27.88) < 0.01);
  assert.ok(Math.abs(deepest(max) - 40.35) < 0.01);
});
test('V44 the diver-free background and approved greeting stay identical and both kick sequences repeat on seek', () => {
  const { createHash } = require('node:crypto');
  const hash = (name) =>
    createHash('sha256')
      .update(fs.readFileSync(path.join(__dirname, '../assets/' + name + '.webp')))
      .digest('hex');
  assert.equal(hash('buddies'), 'b0eda3c52018ea7dc8897b59c6802b2b0eae42e5b2f787d043dee5deed2d9683');
  assert.equal(hash('bubbles'), '14b2ba5d3eb00cd52c6b1f522beef4cbed802682cc9f6bf2ae9281117bd329db');
  const T = require('../vendor/three.min.js');
  require('../src/crew.js');
  const crew = createSwimPair(T);
  function sample(t) {
    crew.place(t, new T.Vector3(), new T.Vector3(0, 0, 1), false);
    return [crew.bubbles, crew.wink].map((sprite) => sprite.userData.kick);
  }
  const start = sample(0),
    next = sample(0.008);
  assert.deepEqual(start, [0, 3]);
  assert.deepEqual(next, [2, 4]);
  for (const i of [0, 1])
    assert.equal(new Set(Array.from({ length: 80 }, (_, j) => sample(j / 1000)[i])).size, 8);
  assert.deepEqual(sample(0), start);
});
test('V44 paired camera and both swimmer placements clear the sampled lakebed', () => {
  const T = require('../vendor/three.min.js');
  require('../src/crew.js');
  const crew = createSwimPair(T);
  const { min, max, reference, origin } = Site.level;
  const corner = new T.Vector3();
  const ledges = swimLedges();
  for (const pool of [min, 6173.02, 6176.29, reference, Site.level.comparison, max]) {
    const point = (t) => new T.Vector3(...Site.position(t, pool));
    const check = ({ x, y, z }) => {
      assert.ok(y < pool - origin);
      assert.ok(y > Math.max(terrain.surface(x, z), ledges.top(x, z)));
    };
    for (let i = 0; i <= 1000; i++) {
      const t = i / 1000,
        forward = new T.Vector3(...Site.facing(t, pool));
      for (const [solo, rear] of [
        [false, false],
        [false, true],
        [true, false],
      ]) {
        crew.place(t, point(t), forward, solo, rear);
        crew.root.updateMatrixWorld(true);
        if (!solo) check(crew.lens(pool - origin));
        for (const diver of solo ? [crew.wink] : [crew.bubbles, crew.wink]) {
          assert.ok(diver.isSprite);
          // Sample two rings beyond the corners of the camera-facing sprite.
          const center = diver.getWorldPosition(new T.Vector3());
          const radius = Math.hypot(diver.scale.x, diver.scale.y) / 2;
          for (const sign of [-1, 1])
            for (let k = 0; k < 8; k++) {
              const theta = (k * Math.PI) / 4;
              check(
                corner.set(radius * Math.cos(theta), sign * radius, radius * Math.sin(theta)).add(center),
              );
            }
        }
      }
    }
  }
});
test('V46 scenic lenses and glides clear sampled terrain over changing water', () => {
  require('../src/journey.js');
  for (const level of [Site.level.min, Site.level.reference, Site.level.max]) {
    const height = level - Site.level.origin;
    const shots = visitShots(geography.landmarks(terrain, Site, level), terrain, height);
    function above([x, y, z]) {
      assert.ok(y > terrain.surface(x, z) + 0.25);
    }
    for (const [i, shot] of shots.entries()) {
      above(shot[0]);
      if (![1, 2, 3].includes(i)) continue;
      const from = shots[i - 1][0];
      for (let j = 0; j <= 200; j++) above(from.map((v, k) => v + ((shot[0][k] - v) * j) / 200));
    }
    assert.ok(shots[2][0][1] > height && shots[3][0][1] < height);
  }
});
test('V47 pressure differences follow original units and retain source values', () => {
  const profile = {
    altitude: ['0', 'ft'],
    start: ['3000', 'psi'],
    turn: ['120', 'bar'],
    reserve: ['600', 'psi'],
  };
  const before = structuredClone(profile);
  // NIST SP 811 B.8 prints 6894.757 Pa per psi to seven significant digits.
  const bar = 6894.757 / 100000;
  for (const system of ['US', 'SI']) {
    const factor = system === 'US' ? bar : 1;
    const answer = O.comparePressures(profile, system);
    assert.equal(answer.invalid, false);
    assert.deepEqual(answer.missing, ['Depth limit', 'Duration', 'Oxygen']);
    assert.equal(answer.unit, system === 'US' ? 'psi' : 'bar');
    assert.ok(Math.abs(Number(answer.rows[0].gap) * factor - (3000 * bar - 120)) < 0.005 * factor + 0.00002);
    assert.ok(Math.abs(Number(answer.rows[1].gap) * factor - (120 - 600 * bar)) < 0.005 * factor + 0.00002);
  }
  assert.deepEqual(profile, before);
});
test('V47 incomplete, invalid, reversed, adjacent and tiny pressures', () => {
  const start = ['10', 'bar'],
    turn = ['9.999999', 'bar'],
    reserve = ['.000001', 'psi'];
  const good = { start, turn, reserve };
  for (const profile of [
    {},
    { start },
    { turn, reserve },
    { ...good, turn: start },
    { ...good, turn: ['200', 'psi'] },
    { ...good, start: ['10.', 'bar'] },
    { ...good, reserve: ['0', 'bar'] },
    { ...good, oxygen: ['101', '%'] },
    { ...good, start: ['10', 'm'] },
  ]) {
    assert.deepEqual(O.comparePressures(profile, 'US').rows, []);
  }
  assert.equal(O.comparePressures(good, 'SI').rows[0].gap, '< 0.01');
});
test('V47 exact hundredths and decimal ties agree across both systems', () => {
  for (const [system, u] of [
    ['US', 'psi'],
    ['SI', 'bar'],
  ]) {
    const compare = (a, b, c) =>
      O.comparePressures({ start: [a, u], turn: [b, u], reserve: [c, u] }, system).rows.map((row) => row.gap);
    assert.deepEqual(compare('150', '149.99', '149.98'), ['0.01', '0.01']);
    assert.deepEqual(compare('110.015', '110', '109.985'), ['0.02', '0.02']);
    assert.deepEqual(compare('3000.125', '3000', '2999.875'), ['0.13', '0.13']);
    assert.deepEqual(compare('3000.010001', '3000', '2999.990001'), ['0.01', '< 0.01']);
    assert.deepEqual(compare('0002.0', '.5', '.1'), ['1.5', '0.4']);
  }
});

test('JB-187 the invitation session owns no briefing or scenario switches', () => {
  const session = require('../src/session.js')();
  session.activate(sample, 'Your preview');
  session.activate({ ...sample, meet: 'Other meeting' }, 'Received');
  assert.equal(session.briefing, undefined);
  assert.equal(session.switchSource, undefined);
});
test('JB-G3 one complete orbit and an exact retrace at every lake level', () => {
  for (const pool of [Site.level.min, Site.level.reference, Site.level.max]) {
    let previous = 0,
      angle = 0;
    for (let i = 0; i <= 1000; i++) {
      const t = i / 1000,
        p = Site.position(t, pool);
      assert.ok(Math.hypot(...Site.facing(t, pool)) > 0.1);
      if (i <= 360) assert.ok(p.every((v, k) => Math.abs(v - Site.position(1 - t, pool)[k]) < 1e-8));
      if (i >= 360 && i <= 640) {
        const x = p[0] - Site.snag.x,
          z = p[2] - Site.snag.z;
        assert.ok(Math.abs(Math.hypot(x, z) - 19.5) < 1e-6);
        const a = Math.atan2(z, x);
        if (i > 360) angle += Math.atan2(Math.sin(a - previous), Math.cos(a - previous));
        previous = a;
      }
    }
    assert.ok(Math.abs(angle + 2 * Math.PI) < 1e-6);
  }
});

test('JB-G4 QR fields are deliberate and reject retired formats', () => {
  const leader = { id: 'TEST111', first: 'River', last: 'Lake', email: 'test@example.invalid' };
  const e = O.edition({ ...sample, leader });
  assert.deepEqual(O.decode(O.encode(e)).leader, leader);
  assert.ok(Object.isFrozen(e.leader));
  assert.match(O.encode(e), /^#invite=1[.]/);
  assert.equal(
    O.buddyPayload(e.leader),
    'buddy;TEST111;firstName:River;lastName:Lake;email:test@example.invalid',
  );
  assert.throws(() => O.encode({ ...e, status: 'Canceled' }));
  assert.throws(() => O.decode(old.buddy));
  assert.throws(() => O.decode(old.buddy.replace('#jb2=', '#jb1=')));
  for (const invalid of [{ first: 'Fake;email:' }, { email: 'no' }, { id: 'a b' }, { last: 'x\ny' }])
    assert.throws(() => O.edition({ ...sample, leader: { ...leader, ...invalid } }));
});

test('JB-G7 public fragments reject extra fields, bounds and legacy edits', () => {
  const parse = vm.runInNewContext(
    fs.readFileSync(path.join(__dirname, '../src/adventure.js'), 'utf8') + ';CoveLink.parse',
    { Site },
  );
  for (const value of [
    '#adventure#jb1=x',
    '#place-7',
    '#view=-44.1,4,50,-90,17,34,4857.83,0,0@6',
    '#view=-44.1,4,50,-90,17,34,4857.83,0,0@4@2',
    '#place-0?host=A',
    '#view=1,2,3,1,2,3,4856,0,0',
    '#view=0,0,4,0,0,0,0,0,0',
    '#view=0,0,4,0,0,0,4856,0,0,1',
    O.encode(sample),
  ])
    assert.equal(parse(value), null);
  assert.equal(parse('#place-4'), null);
  assert.equal(parse('#view=-44.1,4,50,-90,17,34,4857.83,0,0@4'), null);
  assert.equal(parse('#adventure').adventure, true);
  assert.equal(parse('#view=-44.1,4,50,-90,17,34,4857.83,0,0'), null);
});

test('JB-G9 diver sheet is one lossless image without metadata', () => {
  const art = fs.readFileSync(path.join(__dirname, '../assets/divers.webp'));
  // Recheck every pose and the separate greeting before accepting new sheet bytes.
  const digest = require('node:crypto').createHash('sha256').update(art).digest('hex');
  assert.equal(digest, '89226c12ac02f50031d85dcf35c81b0dc04f78f4f653220a3f9fcc0086fade5d');
  assert.equal(art.toString('ascii', 0, 4), 'RIFF');
  assert.equal(art.toString('ascii', 8, 16), 'WEBPVP8L');
  const size = art.readUInt32LE(16);
  assert.equal(20 + size + (size % 2), art.length);
  assert.equal(art.readUInt32LE(4) + 8, art.length);
  assert.equal(art[20], 47);
  const bits = art.readUInt32LE(21);
  assert.equal((bits & 16383) + 1, 1024);
  assert.equal(((bits >>> 14) & 16383) + 1, 944);
});

test('JB-G10 surface wakes and shot-specific habitat stay in their own scenes', () => {
  const T = (global.THREE = require('../vendor/three.min.js'));
  const scene = new T.Scene();
  const { boats, update } = createScenery(scene, terrain, geography);
  for (const boat of boats.children.slice(0, 2)) {
    const wake = boat.getObjectByName('Stern ripples');
    assert.ok(wake.isLineSegments);
    const points = wake.geometry.attributes.position;
    for (let i = 0; i < points.count; i++) assert.ok(Math.abs(points.getY(i)) < 0.025);
    for (const t of [28.333, 41, 90]) {
      update(t - 0.01, 50, 'meet');
      const prior = boat.position.clone();
      update(t + 0.01, 50, 'pair');
      assert.ok(prior.distanceTo(boat.position) < 0.05);
    }
  }
  // Both boat paths stay over open water inside the detailed view,
  // clear of the example divers even at the lowest displayed level.
  for (let time = 0; time <= 220; time += 2) {
    update(time, 50);
    for (const boat of boats.children.slice(0, 2)) {
      const { x, z } = boat.getWorldPosition(new T.Vector3());
      assert.ok(z > terrain.z0 && z < terrain.z1 && x > terrain.x0 && x < terrain.x1);
      assert.ok(50 - terrain.surface(x, z) > 10);
      for (let i = 0; i <= 50; i++) {
        const [sx, , sz] = Site.position(i / 50, 6170);
        assert.ok(Math.hypot(sx - x, sz - z) > 110);
      }
    }
  }
  const visible = (name) => {
    let node = scene.getObjectByName(name);
    assert.ok(node, name);
    for (; node; node = node.parent) if (!node.visible) return false;
    return true;
  };
  for (const key of ['shells', 'claws', 'shadow', 'fish', 'away', 'dim', 'wall', 'return', 'friend', '']) {
    update(1, 50, key, 4);
    for (const name of ['Crushed can', 'Lost fishing pole', 'Overturned camp chair'])
      assert.equal(visible(name), key === 'return', name);
    assert.equal(visible('Crayfish'), ['claws', 'friend', ''].includes(key));
    assert.equal(visible('Catfish'), ['shadow', 'fish', 'away', ''].includes(key));
    assert.equal(visible('Catfish eyes'), ['fish', 'away', ''].includes(key));
    assert.equal(visible('Story wall'), key === 'wall');
  }
});

test('JB-G11 camera headings use true north and seasonal readings follow the selected month', () => {
  require('../src/conditions.js');
  require('../src/compass.js');
  const { reading } = CoveCompass;
  const north = TrinidadGeography.north;
  const labels = 'N NNE NE ENE E ESE SE SSE S SSW SW WSW W WNW NW NNW'.split(' ');
  function view(degrees, depth = 0) {
    const radians = (degrees * Math.PI) / 180 + north;
    return reading({ x: Math.sin(radians) * 0.2, z: -Math.cos(radians) * 0.2 }, north, depth);
  }
  for (const [i, label] of labels.entries()) {
    for (const d of [-11.249, 0, 11.249]) assert.equal(view(i * 22.5 + d).label, label);
  }
  assert.equal(view(359.9).label, 'N');
  assert.equal(reading({ x: 0.20, z: -0.98 }, north, 0).label, 'NNE');
  assert.equal(view(0, -1).feet, 0);
  assert.equal(view(0, 4.7).feet, 5);
  const profiles = [
    [39, 39, 39, 39],
    [54, 52, 50, 48],
    [70, 67, 55, 52],
    [62, 60, 58, 56],
    [49, 49, 49, 49],
  ];
  for (const [month, season] of [0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 4, 0].entries()) {
    const at = (d) => CoveCompass.waterAt(d, month);
    assert.deepEqual([at(0), at(25), at(45), at(65)], profiles[season]);
    assert.equal(at(-1), at(0));
    assert.equal(at(90), at(65));
  }
  assert.equal(CoveCompass.waterAt(30, 6), 63);
  assert.equal(CoveCompass.waterAt(30, 6, true), 17);
  assert.equal(CoveCompass.waterAt(35, 2), 51);
  assert.deepEqual(CoveCompass.labels(30, true, 6), ['9 m', '17°C']);
});

test('JB-G11 marker bearings cross north and respect projection, pitch and actual dialogue bounds', () => {
  const T = require('../vendor/three.min.js');
  require('../src/compass.js');
  const cam = new T.PerspectiveCamera(90, 1, 0.1, 100);
  const delta = (x, y, z) => {
    cam.updateMatrixWorld();
    return CoveCompass.offset(cam, cam.getWorldDirection(new T.Vector3()), new T.Vector3(x, y, z), {
      halfWidth: 0.5,
      top: -0.5,
    });
  };
  assert.equal(delta(0, 0, -10), 0);
  assert.ok(delta(-9.99, 0, -10) < 0);
  assert.ok(delta(9.99, 0, -10) > 0);
  for (const args of [
    [10.1, 0, -10],
    [0, 10.1, -10],
    [0, 0, 10],
    [0, 0, -101],
    [0, 0, -0.01],
    [0, 0, 0],
    [0, -6, -10],
  ])
    assert.equal(delta(...args), null);
  assert.ok(delta(6, -6, -10) > 0);
  cam.setViewOffset(100, 100, 0, 20, 100, 100);
  assert.equal(delta(0, 8, -10), null);
  cam.clearViewOffset();
  cam.lookAt(0, 10, -1);
  assert.equal(delta(0, 0, -10), null);
  cam.lookAt(-1, 0, -10);
  assert.ok(Math.abs(delta(1, 0, -10) - (2 * Math.atan(0.1) * 8) / Math.PI) < 1e-6);
  cam.lookAt(1, 0, 10);
  assert.ok(Math.abs(delta(-1, 0, 10) - (2 * Math.atan(0.1) * 8) / Math.PI) < 1e-6);
});

test('JB-187 mixed units preserve exact pressure ordering', () => {
  const small = { start: ['2948.280706', 'psi'], turn: ['203.276799', 'bar'], reserve: ['100', 'bar'] };
  const inverted = { start: ['70.580689', 'bar'], turn: ['1023.686346', 'psi'], reserve: ['600', 'psi'] };
  assert.equal(O.issue(small), '');
  assert.equal(O.comparePressures(small, 'SI').rows[0].gap, '< 0.01');
  assert.deepEqual(O.decode(O.encode({ ...sample, profile: small })).profile, small);
  assert.throws(() => O.encode({ ...sample, profile: inverted }));
  assert.throws(() => O.decode(old.conflict));
  assert.equal(O.comparePressures(inverted, 'SI').invalid, true);
  assert.deepEqual(O.comparePressures(inverted, 'SI').rows, []);
});
test('JB-054 JB-188 reject retired and damaged copies, omit workflow and private fields', () => {
  assert.throws(() => O.decode(old.invite));
  assert.throws(() => O.decode(old.changed));
  const oversized = JSON.parse(Buffer.from(old.invite.slice(5), 'base64url'));
  // Isolated surrogates serialize as six ASCII characters each.
  for (const [key, length] of [
    ['message', 180],
    ['host', 40],
    ['meet', 70],
  ])
    oversized[key] = String.fromCharCode(0xd800).repeat(length);
  oversized.profile.start = ['3000', 'psi'];
  oversized.profile.turn = ['1500', 'psi'];
  const large = '#jb1=' + Buffer.from(JSON.stringify(oversized)).toString('base64url');
  assert.ok(large.length > 2600 && large.length < 4800);
  assert.throws(() => O.decode(large));
  // Even an intact checksum cannot make a malformed plan valid.
  const invalid = JSON.parse(Buffer.from(O.encode(sample).split('.')[1], 'base64url'));
  invalid[0] = null;
  const body = Buffer.from(JSON.stringify(invalid)).toString('base64url');
  let sum = 2166136261;
  for (const byte of Buffer.from(body)) sum = Math.imul(sum ^ byte, 16777619);
  assert.throws(() => O.decode('#invite=1.' + body + '.' + (sum >>> 0).toString(36)));

  const e = { ...sample, host: '海'.repeat(40), message: '🐟'.repeat(90), meet: 'é'.repeat(70) };
  const h = O.encode({ ...e, issued: 'never', code: 'BADBAD', notes: 'never' });
  assert.equal(h, O.encode(e));
  assert.deepEqual(O.decode(h), e);
  for (const invalid of [
    h + '&invite=x',
    h.slice(0, -1),
    h.replace('1.', '2.'),
    h + 'x'.repeat(4801),
    h.replace(/1[.]./, '1.!'),
    '#invite=',
    old.canceled.slice(0, -3),
  ])
    assert.throws(() => O.decode(invalid));
  assert.throws(() => O.encode({ ...e, date: '' }));
  assert.throws(() => O.encode({ ...e, message: e.message + 'x' }));
});
test('V17 changed release resources carry the displayed edition through scene imports', () => {
  const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
  const html = read('index.html');
  assert.match(html, /id="edition-label" title="Trinidad 4">Example dive</);
  const edition = 'Trinidad4';
  assert.ok(!html.includes('compare-readings'));
  assert.ok(read('compare.html').includes('class="gold">Trinidad 4<'));
  for (const file of [
    'style.css',
    'assets/buddies.webp',
    'assets/divers.webp',
    'src/pixels.js',
    'src/instrument.js',
    'src/preferences.js',
    'src/buddy.js',
    'src/outing.js',
    'src/itinerary.js',
    'src/guide.js',
    'src/trinidad.js',
    'src/planner.js',
    'src/gas.js',
    'src/profile.js',
    'src/cove.js',
    'src/team.js',
    'src/replay.js',
    'src/conditions.js',
    'src/comparison.js',
    'src/clearance.js',
    'src/presenter.js',
    'src/world.js',
    'src/site.js',
    'src/adventure.js',
    'src/app.js',
  ])
    assert.ok(html.includes('"' + file + '?v=' + edition + '"'), file);
  assert.ok(read('src/app.js').includes("'.js?v=" + edition + "'"));
  assert.ok(read('src/guide.js').includes("'assets/lake.svg?v=" + edition + "'"));
  assert.ok(read('style.css').includes("'assets/bubbles.webp?v=" + edition + "'"));
});

test('JB-L1 late fall is mixed and summer changes gradually across the layer', () => {
  require('../src/conditions.js');
  for (let z = 0; z <= 70; z += 0.25) {
    assert.equal(CoveWater.temperature(z, 10), 49);
    assert.equal(CoveWater.temperature(z, 10, true), 9);
    assert.ok(CoveWater.temperature(z + 1, 6) <= CoveWater.temperature(z, 6));
    assert.ok(CoveWater.sample(z + 1, 6).light <= CoveWater.sample(z, 6).light);
    assert.ok(CoveWater.sample(z, 10).haze > CoveWater.sample(z, 0).haze);
  }
  assert.ok(CoveWater.sample(38, 6).haze < CoveWater.sample(18, 6).haze);
  assert.equal(CoveWater.sample(38, 10).layer, 0);
  assert.equal(CoveWater.sample(30, 11).name, 'Winter');
});

test('JB-L2 one walleye holds beside the return shelf through every water setting', () => {
  const T = (global.THREE = require('../vendor/three.min.js'));
  const scene = new T.Scene();
  const { update, walleyeHome } = createScenery(scene, terrain, geography);
  const fish = scene.getObjectByName('Walleye');
  assert.equal(walleyeHome.x, Site.walleye.x);
  assert.equal(walleyeHome.z, Site.walleye.z);
  assert.ok(walleyeHome.distanceTo(new T.Vector3(Site.shelf.x, walleyeHome.y, Site.shelf.z)) < 13);
  for (const pool of [50, 57.53, 70]) {
    for (const key of ['pass', 'loose', 'buddy', '', 'school', 'claws']) {
      update(4, pool, key);
      assert.ok(fish.position.distanceTo(walleyeHome) < .07);
      // The shelf appears first. The fish stays hidden until Wink turns on the light.
      assert.equal(fish.visible, ['', 'loose', 'buddy'].includes(key));
      const bounds = new T.Box3().setFromObject(fish);
      assert.ok(bounds.max.y < pool);
      assert.ok(bounds.min.y > terrain.surface(fish.position.x, fish.position.z));
      assert.ok(bounds.max.x - bounds.min.x > 2);
    }
  }
});
test('JB-L1 separated layers hold steady between temperature breaks', () => {
  require('../src/conditions.js');
  const example = [
    { top: 10, bottom: 20 },
    { top: 40, bottom: 50 },
  ];
  assert.deepEqual(
    [0, 15, 20, 30, 40, 45, 55].map((z) => CoveWater.transition(z, example)),
    [0, 0.25, 0.5, 0.5, 0.5, 0.75, 1],
  );
  assert.deepEqual(CoveWater.thermoclines(6), [{ top: 25, bottom: 35 }]);
  assert.deepEqual(CoveWater.thermoclines(10), []);
  assert.equal(CoveWater.sample(60, 10).layer, 0);
  assert.deepEqual(
    [25, 35].map((z) => CoveWater.temperature(z, 6, true)),
    [19, 14],
  );
});

test('JB-L5 guests and guides never need file transfers', () => {
  const read = (name) => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
  assert.doesNotMatch(
    read('index.html')
      .replace('<input id="buddy-photo" type="file" accept="image/jpeg,image/png,image/webp">', '')
      .match(/<[^>]+>/g)
      .filter((tag) => /\bdownload\b|\btype\s*=\s*["']?file\b|offline\.html|worksheet\.js/i.test(tag))
      .join('\n'),
    /./,
  );
  for (const file of fs.readdirSync(path.join(__dirname, '../src')).filter((name) => name.endsWith('.js'))) {
    let source = read('src/' + file);
    if (file === 'buddy.js') {
      assert.doesNotMatch(source, /fetch\(|XMLHttpRequest|Storage|sendBeacon|console\./);
      source = source.replace('picker.files[0]', '');
    }
    const transfer = source.match(
      /\b(?:FileReader|showOpenFilePicker|showSaveFilePicker|createObjectURL|FormData)\b|\.download\s*=|offline\.html|\.files\s*\[/i,
    );
    assert.equal(transfer?.[0], undefined, file + ' contains ' + transfer?.[0]);
  }
});

test('JB-L6 wider basin is checked, agrees with the cove and shares every seam segment', () => {
  const bytes = Buffer.from(TrinidadBasin, 'base64');
  assert.equal(
    require('node:crypto').createHash('sha256').update(bytes).digest('hex'),
    '8bb3556ce511ad57d73c88cfc026742354aa921c8db319fa7e1ddc552d8690ad',
  );
  for (const damaged of [TrinidadBasin.slice(4), 'Z' + TrinidadBasin.slice(1)])
    assert.throws(() => readTrinidadBasin(damaged, terrain));
  for (let j = 98; j <= 174; j++)
    for (let i = 115; i <= 170; i++)
      assert.ok(Math.abs(basin.height(i, j) - terrain.bed(basin.x0 + i * 20, basin.z0 + j * 20)) < 1e-8);
  const T = require('../vendor/three.min.js');
  const scene = new T.Scene();
  createLake(T, scene, terrain, Site, basin);
  const sheet = scene.getObjectByName('Reservoir surface').geometry.parameters;
  assert.deepEqual([sheet.width, sheet.height], [5700, 4420]);
  const bed = scene.getObjectByName('Reservoir bed').geometry;
  const seam = new Map();
  const key = (a, b) => Math.min(a, b) * bed.attributes.position.count + Math.max(a, b);
  for (let row of [0, 608]) for (let a = row * 441; a < row * 441 + 440; a++) seam.set(key(a, a + 1), 0);
  for (let col of [0, 440]) for (let a = col; a < 608 * 441; a += 441) seam.set(key(a, a + 441), 0);
  const triangles = bed.index.array;
  for (let i = 0; i < triangles.length; i += 3)
    for (let j = 0; j < 3; j++) {
      const id = key(triangles[i + j], triangles[i + ((j + 1) % 3)]);
      if (seam.has(id)) seam.set(id, seam.get(id) + 1);
    }
  assert.equal(seam.size, 2096);
  assert.ok([...seam.values()].every((n) => n === 2));
});

test('JB-L7 the trailhead is a dry, named destination outside the inner map', () => {
  const T = (global.THREE = require('../vendor/three.min.js'));
  const scene = new T.Scene();
  createShore(scene, terrain, geography, basin);
  const { restroom, parking } = geography.landmarks(terrain, Site, Site.level.max);
  const roof = scene.getObjectByName('Restroom').position;
  assert.ok(Math.hypot(roof.x - 276, roof.z - 1060) < 1);
  assert.equal(roof.y, basin.surface(restroom.x, restroom.z));
  assert.ok(roof.y > Site.level.max - Site.level.origin && roof.z > terrain.z1 && roof.z > parking.z);
  assert.equal(Site.stops[6][3], 'restroom');
  const parse = vm.runInNewContext(
    fs.readFileSync(path.join(__dirname, '../src/adventure.js'), 'utf8') + ';CoveLink.parse',
    { Site },
  );
  assert.equal(parse('#place-6'), null);
  assert.equal(parse('#place-6?host=test'), null);
  const surfaces = [];
  scene.traverse((m) => { if (['South Shore road', 'Gravel shoulders', 'Gravel spur'].includes(m.name)) surfaces.push(m); });
  assert.equal(surfaces.length, 6);
  for (const mesh of surfaces) {
    const { name } = mesh;
    const { position, uv, uv2 } = mesh.geometry.attributes;
    assert.ok(mesh.material.map.isDataTexture);
    const period = 55;
    for (let i = 0; i < position.count; i++) {
      assert.ok(position.getZ(i) >= basin.z0 && Number.isFinite(position.getY(i)));
      assert.ok(Math.abs(period * uv.getX(i) - position.getX(i)) < 0.001, name + ' texture x');
      assert.ok(Math.abs(period * uv.getY(i) - position.getZ(i)) < 0.001, name + ' texture z');
      if (name === 'South Shore road') {
        assert.ok(mesh.material.aoMap.isDataTexture);
        assert.ok(Math.abs(87 * uv2.getX(i) - position.getX(i)) < 0.001, name + ' shading x');
        assert.ok(Math.abs(87 * uv2.getY(i) - position.getZ(i)) < 0.001, name + ' shading z');
      }
    }
  }
});

test('JB-067 the shared safety stop tracks the return at every water setting', () => {
  for (let i = 0; i <= 2000; i++) {
    const level = 6170 + i / 100,
      at = Site.stopAt(level);
    assert.ok(at > 0.64 && at < 1);
    const [x, y, z] = Site.position(at, level);
    assert.ok(Math.abs(level - 6120 - y - 15) < 1e-7);
    assert.ok(y - terrain.surface(x, z) > 13);
    const arrival = Site.advanceSwim(at - 0.001, 0, 0.055 + 1 / 30, at);
    assert.equal(arrival.t, at);
    assert.ok(Math.abs(arrival.elapsed - 1) < 1e-8);
    const start = Site.advanceSwim(at, arrival.elapsed, 178 / 30, at);
    assert.equal(start.t, at);
    assert.ok(Math.abs(start.elapsed - 179) < 1e-8);
    const done = Site.advanceSwim(start.t, start.elapsed, 1.3 / 30, at);
    assert.equal(done.elapsed, 180);
    assert.ok(Math.abs(done.t - at - 0.01 / 55) < 1e-9);
    assert.ok(Site.advanceSwim(done.t, done.elapsed, 1, at).t > done.t);
  }
  assert.equal(Site.stopAt(NaN), null);
  assert.equal(Site.stopAt(6169.99), null);
});

test('JB-067 slow rendering does not extend the stop clock or jump the camera', () => {
  const stop = Site.stopAt(Site.level.reference);
  let state = { t: stop, elapsed: 0 };
  for (let i = 1; i <= 6; i++) {
    state = Site.advanceSwim(state.t, state.elapsed, 1, stop);
    assert.equal(state.t, stop);
    assert.equal(state.elapsed, 30 * i);
  }
  const resumed = Site.advanceSwim(stop, 179, 3, stop);
  assert.ok(resumed.t > stop && resumed.t - stop <= 0.18 / 55 + 1e-12);
  assert.equal(resumed.elapsed, 180);
  assert.equal(Site.advanceSwim(0, 0, 10, null).t, 0.18 / 55);
});

test('JB-175 winter is ten degrees cooler than late fall with independent visibility', () => {
  for (const month of [11, 0, 1]) {
    for (const depth of [0, 5, 15, 25, 30, 35, 45, 55, 65, 80]) {
      assert.equal(CoveWater.temperature(depth, month), 39);
      assert.equal(CoveWater.temperature(depth, month, true), 4);
      assert.equal(CoveWater.temperature(depth, month), CoveWater.temperature(depth, 10) - 10);
    }
    assert.notEqual(CoveWater.sample(20, month).haze, CoveWater.sample(20, 10).haze);
    assert.deepEqual(CoveWater.thermoclines(month), []);
  }
  assert.deepEqual([5, 25, 35, 65].map(ft => CoveWater.temperature(ft, 6)), [70, 67, 58, 52]);
});

test('JB-112 round only guest conversions and keep adjacent pressure limits distinct', () => {
  const profile = {depth:['45','ft'], altitude:['4858','ft'], start:['3000','psi'], turn:['1500','psi'], reserve:['500','psi']};
  const before = JSON.stringify(profile);
  assert.deepEqual(O.guestValues(profile, 'SI'), {
    depth:'≈ 14 m', altitude:'≈ 1481 m', start:'≈ 207 bar', turn:'≈ 103 bar', reserve:'≈ 34 bar',
  });
  assert.equal(O.guestValues(profile, 'US').depth, '45 ft');
  assert.equal(JSON.stringify(profile), before);
  assert.equal(O.guestValues({depth:['0.000001','ft']}, 'SI').depth, '≈ 0.0000003 m');
  const labels = O.guestValues({...profile, turn:['2999','psi']}, 'SI');
  assert.notEqual(labels.start, labels.turn);
});

test('JB-137 JB-194 preserve the exact buddy payload through every current invitation', () => {
  const base = 'buddy;0001;firstName:Zoë;lastName:Lake;email:guide@example.invalid';
  for (const payload of [base, base + ';leaderNr:00042']) {
    const leader = O.readBuddy(payload);
    for (const extra of [{}, {time:'21:15'}, {
      swim:require('../src/itinerary.js').sample,
      profile:{depth:['30','ft'], duration:['30','min'], oxygen:['21','%']},
    }]) {
      const decoded = O.decode(O.encode({...sample, leader, ...extra}));
      assert.equal(O.buddyPayload(decoded.leader), payload);
    }
  }
  for (const value of ['site;123',base+';',base+';leaderNr:A',base+';leaderNr:',base+';leaderNr:1;extra:2',
    base+'\n',base.replace('firstName:', 'FirstName:'),base.replace('Zoë', '')])
    assert.throws(() => O.readBuddy(value));
});
