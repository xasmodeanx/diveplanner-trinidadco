// JB-021, JB-025, JB-030, JB-032, JB-144, JB-155, JB-205.
// Independent observations, model controls and regressions for the shoreline.
const assert = require('node:assert/strict');
const test = require('node:test');
const T = (global.THREE = require('../vendor/three.min.js'));
const site = globalThis.Site = require('../src/site.js');
const { advanceSwimmer } = require('../src/lens.js');
for (const file of [
  'grid',
  'terrain',
  'basin',
  'geography',
  'ledges',
  'shore',
  'habitat',
  'scenery',
  'lake',
  'snag',
]) {
  require('../src/' + file + '.js');
}
const grid = readTrinidadTerrain(TrinidadGrid, site.snag);
const geo = TrinidadGeography;
const ledges = createLedges(T, grid, new T.MeshBasicMaterial({ side: T.DoubleSide }));

test('JB-025 JB-144 rock fragments stay local and leave open water west of the point', () => {
  const pos = ledges.mesh.geometry.attributes.position;
  assert.ok(pos.count > 10000);
  let longest = 0;
  for (let i = 0; i < pos.count; i++) {
    const p = new T.Vector3().fromBufferAttribute(pos, i);
    assert.ok(p.toArray().every(Number.isFinite));
    const next = new T.Vector3().fromBufferAttribute(pos, i % 3 === 2 ? i - 2 : i + 1);
    longest = Math.max(longest, p.distanceTo(next));
  }
  assert.ok(longest < 16, 'A single rock spans ' + longest.toFixed(2) + ' ft');
  for (const [x, z] of [[-120, -180], [-92, -90], [-40, -132], [14, -156]]) {
    assert.equal(ledges.top(x, z), -Infinity, 'Open water at ' + [x, z]);
    assert.ok(grid.surface(x, z) < 57.53);
  }
});

test('JB-021 JB-025 JB-030 the pool moves the shoreline while the pin and features stay fixed', () => {
  const reference = geo.landmarks(grid, site, site.level.reference);
  assert.equal(site.level.reference, 6177.53);
  assert.deepEqual(reference.parking, { x: 0, z: 0 });
  assert.deepEqual(site.snag, { x: 38, z: -988 });
  for (const [level, x, z] of [
    [6170, -87.7938, -195.3030],
    [6177.53, -72.3958, 25.6250],
    [6181.32, -42.0390, 81.0266],
    [6190, 215.5399, 169.2090],
  ]) {
    const marks = geo.landmarks(grid, site, level);
    assert.ok(Math.hypot(marks.inlet.x - x, marks.inlet.z - z) < 0.02);
    assert.ok(Math.abs(grid.surface(marks.inlet.x, marks.inlet.z) - (level - 6120)) < .001);
    for (const key of ['parking', 'restroom', 'bluff', 'snag', 'wall', 'rocks'])
      assert.deepEqual(marks[key], reference[key]);
  }
  // Display controls only. The shoreline in the screenshot has no established pool date.
  assert.ok(Math.abs(grid.surface(0, 0) - 57.98) < 1e-6);
  assert.ok(grid.surface(0, 0) < 6181.32 - 6120);
  for (const feet of [6170, 6177.53, 6177.96, 6177.97, 6177.98, 6178.27, 6178.28, 6181.32, 6190]) {
    assert.equal(site.pinExposed(feet), feet < 6120 + grid.surface(0, 0));
    assert.equal(site.pointExposed(feet), feet < 6120 + grid.surface(reference.bluff.x, reference.bluff.z));
  }
});

test('JB-032 JB-205 the surface view over the tree looks back toward the South Shore pin', () => {
  for (const level of [6170, 6177.53, 6181.32, 6190]) {
    const [eye, aim] = geo.closeView('snag', geo.landmarks(grid, site, level), grid, level - 6120);
    assert.deepEqual([eye[0], eye[2]], [38, -988]);
    assert.ok(Math.abs(eye[1] - (level - 6120) - 1.4) < 1e-6);
    assert.deepEqual([aim[0], aim[2]], [0, 0]);
    assert.ok(aim[2] > eye[2]);
  }
});

test('JB-030 JB-032 the roads, spurs and amenities stay separate from the meeting pin', () => {
  const scene = new T.Scene();
  const basin = readTrinidadBasin(TrinidadBasin, grid);
  const drive = createShore(scene, grid, geo, basin);
  const names = [];
  scene.traverse((object) => names.push(object.name));
  assert.equal(names.filter((name) => name === 'South Shore road').length, 2);
  assert.equal(names.filter((name) => name === 'Gravel spur').length, 2);
  const hut = scene.getObjectByName('Restroom').position;
  assert.deepEqual([hut.x, hut.z], [276, 1060]);
  assert.equal(hut.y, basin.surface(276, 1060));
  assert.equal(drive.vehicles.length, 4);
  drive(0, 57.53);
  for (const vehicle of drive.vehicles.slice(0, 3)) {
    const { x, y, z } = vehicle.position;
    assert.ok(z > 120 && z < 165 && Math.abs(x) < 105);
    assert.ok(vehicle.visible && Math.abs(y - basin.surface(x, z) - .32) < .01);
  }
  drive(0, 70);
  for (const vehicle of drive.vehicles.slice(0, 3)) assert.equal(vehicle.visible, false);
  const car = drive.vehicles.at(-1);
  const from = car.position.clone();
  drive(15, 57.53);
  assert.ok(from.distanceTo(car.position) > 180);
});

test('JB-032 JB-144 driftwood and spectators sit on the illustrated shore at reference', () => {
  const { fork, treesLayerGroup, cliff } = createScenery(new T.Scene(), grid, geo);
  assert.ok(fork && fork.parent === treesLayerGroup);
  const m = new T.Matrix4();
  fork.getMatrixAt(0, m);
  const root = new T.Vector3().setFromMatrixPosition(m);
  assert.ok(Math.hypot(root.x + 76, root.z - 62) < .5);
  assert.ok(root.y > 57.53 && root.y < 70 && root.y - grid.surface(root.x, root.z) < 3);
  assert.equal(cliff.children.length, 3);
  for (const person of cliff.children) {
    const { x, y, z } = person.position;
    const feet = y - 0.5 * person.scale.y;
    assert.ok(Math.abs(feet - grid.surface(x, z)) < 0.01);
    assert.ok(feet > 57.53 && feet + 0.05 >= ledges.top(x, z));
  }
});

test('JB-025 JB-030 JB-144 the moving shoreline stays in the phone frame, including Low', () => {
  const camera = new T.PerspectiveCamera(44, 320 / 466, 0.16, 4800);
  camera.zoom = 0.9 * camera.aspect;
  camera.updateProjectionMatrix();
  for (let step = 0; step <= 2000; step++) {
    const level = 6170 + step / 100;
    const marks = geo.landmarks(grid, site, level);
    const [eye, aim] = geo.closeView('inlet', marks, grid, level - 6120);
    assert.ok(
      eye[1] > Math.max(grid.surface(eye[0], eye[2]), ledges.top(eye[0], eye[2])) + 1.3,
      'Eye in bank at ' + level,
    );
    camera.position.set(...eye);
    camera.lookAt(...aim);
    camera.updateMatrixWorld();
    const p = new T.Vector3(marks.inlet.x, level - 6120, marks.inlet.z).project(camera);
    assert.ok(
      Math.abs(p.x) < 0.78 && Math.abs(p.y) < 0.5 && Math.abs(p.z) < 1,
      'Waterline at ' + level + ' projects to ' + p.toArray(),
    );
  }
});

test('JB-025 JB-032 underwater shelf is solid and stationary through pool and light changes', () => {
  const scene = new T.Scene();
  const lake = createLake(T, scene, grid, site, readTrinidadBasin(TrinidadBasin, grid));
  const rock = createLedges(T, grid, lake.rockMaterial);
  const { mesh } = rock;
  lake.uniforms.contours.value = 1;
  assert.equal(scene.getObjectByName('Reservoir bed').material.uniforms.contours.value, 1);
  assert.equal(mesh.material.uniforms.contours.value, 0, 'Illustrated relief cannot carry bed contours');
  const positions = mesh.geometry.attributes.position.array;
  assert.deepEqual(positions, ledges.mesh.geometry.attributes.position.array);
  const saved = positions.slice();
  const depths = mesh.material.uniforms.rockShade.value.image.data;
  let lit = 0;
  for (let i = 0; i < depths.length; i += 4) if (depths[i]) lit++;
  assert.ok(lit > 1000);
  const marks = geo.landmarks(grid, site, 6181.32);
  const [eye, aim] = geo.closeView('wall', marks, grid, 61.32).map((p) => new T.Vector3(...p));
  const ray = new T.Raycaster(eye, aim.sub(eye).normalize());
  const hit = ray.intersectObject(mesh, false)[0].point;
  assert.ok(hit.y < 45 && hit.y > 27);
  assert.ok(hit.y > grid.surface(hit.x, hit.z));
  for (const pool of [6170, 6181.32, 6190, 6177.53]) {
    lake.pool(pool);
    for (const mode of [0, 1, 2]) {
      lake.light(mode, true, true, false);
      assert.equal(mesh.material.uniforms.water.value, pool - 6120);
      assert.equal(scene.getObjectByName('Reservoir surface').visible, mode !== 2);
      assert.deepEqual(positions, saved);
    }
  }
});

test('JB-155 camera clearance agrees with independent rays over lips, open water and the free swim route', () => {
  const ray = new T.Raycaster(new T.Vector3(), new T.Vector3(0, -1, 0));
  let solid = 0;
  for (const [x, z] of [
    [-90, -613],
    [70, -756],
    [60, -744],
    [105, -340],
    [-175, 6],
    [-40, -132],
  ]) {
    for (let j = -4; j <= 4; j++) {
      const u = x + j * 0.51;
      ray.ray.origin.set(u, 85, z);
      const hit = ray.intersectObject(ledges.mesh, false)[0];
      const roof = ledges.top(u, z);
      if (hit) {
        solid++;
        assert.ok(Math.abs(hit.point.y - roof) < 0.0001);
      } else assert.equal(roof, -Infinity);
    }
  }
  assert.ok(solid >= 12);
  for (const level of [6170, 6177.53, 6181.32, 6190]) {
    const marks = geo.landmarks(grid, site, level);
    for (const place of ['inlet', 'snag', 'parking', 'wall', 'bluff']) {
      const [[x, y, z]] = geo.closeView(place, marks, grid, level - 6120);
      assert.ok(y > Math.max(grid.surface(x, z), ledges.top(x, z)) + 1.3, place);
    }
    for (let k = 0; k <= 500; k++) {
      const [x, y, z] = site.position(k / 500, level);
      assert.ok(y > ledges.top(x, z) + 1.4, 'Displayed route at ' + [level, k]);
    }
  }
});

test('JB-155 JB-163 a surfaced swimmer stops before a dry overhang and can still descend', () => {
  const snag = buildSnag(T, { uniforms: {}, lamp: '' }, grid.surface, site.snag);
  snag.updateMatrixWorld();
  const heading = new T.Vector3(0, 0, 1);
  for (const dt of [1 / 30, 0.12]) {
    for (const x of [75, 85, 90, 95, 125]) {
      const eye = new T.Vector3(x, 57.53 + 1.4, -262);
      const step = (forward, lift) =>
        advanceSwimmer(eye, heading, forward * 9 * dt, lift * 5 * dt, grid, 57.53, snag, ledges.top);
      for (let i = 0; i < 650; i++) step(1, 0);
      assert.ok(eye.z > -246 && eye.z < -65 && eye.y === 57.53 + 1.4, 'Swim toward the shelf at the surface');
      const stop = eye.z;
      for (let i = 0; i < 100; i++) step(0, -1);
      assert.ok(eye.y < 57.53 && eye.z === stop, 'Unable to descend at ' + [x, stop, eye.y]);
      for (let i = 0; i < 100; i++) step(0, 1);
      step(-1, 0);
      assert.ok(eye.y === 57.53 + 1.4 && eye.z < stop, 'Back out at the surface');
    }
  }
});

test('JB-155 JB-163 from the Shale shelf a guest can surface, steer toward the point and descend again', () => {
  // Keep the same hold durations at 30 fps and at the slow-frame limit.
  const snag = buildSnag(T, { uniforms: {}, lamp: '' }, grid.surface, site.snag);
  snag.updateMatrixWorld();
  const ray = new T.Raycaster(new T.Vector3(), new T.Vector3(0, -1, 0));
  for (const surface of [50, 57.53, 61.32, 70])
    for (const step of [1 / 30, 0.12]) {
      const eye = new T.Vector3(57, 31.3, -773);
      const direction = new T.Vector3(1.2, -1, 9).normalize();
      const frames = (count, forward, vertical) => {
        const seconds = count / 30;
        for (let time = 0; time < seconds - 1e-8; time += step) {
          const dt = Math.min(step, seconds - time);
          advanceSwimmer(
            eye,
            direction,
            forward * 9 * dt,
            vertical * 5 * dt,
            grid,
            surface,
            snag,
            ledges.top,
          );
        }
      };
      frames(255, 0, 1);
      frames(206, 1, 1);
      direction.applyAxisAngle(new T.Vector3(0, 1, 0), (29 * 1.49) / 30);
      frames(60, 1, 1);
      assert.ok(eye.y > surface && eye.z > -720);
      ray.ray.origin.set(eye.x, 85, eye.z);
      const hit = ray.intersectObject(ledges.mesh, false)[0];
      assert.ok(!hit || hit.point.y < surface, 'The swimmer crossed dry rock');
      frames(100, 0, -1);
      assert.ok(eye.y < surface, 'Still above water at ' + [surface, ...eye.toArray()]);
    }
});

test('JB-144 JB-181 turn the page before revealing the walleye and respect the point at high water', () => {
  const scene = new T.Scene();
  const { cliff, update } = createScenery(scene, grid, geo);
  const { x, z } = geo.landmarks(grid, site, 6177.53).bluff;
  const tip = grid.surface(x, z);
  for (const y of [50, 57.53, tip - .001, tip + .001, 61.32, 70]) {
    update(0, y);
    assert.ok(cliff.children.every(person => person.visible === (y < tip)));
  }
  const fish = scene.getObjectByName('Walleye');
  for (const key of ['pass', 'beam', 'sweep', 'loose', 'buddy', 'return', '']) {
    update(0, 57.53, key);
    assert.equal(fish.visible, ['', 'loose', 'buddy'].includes(key), key);
  }
});
