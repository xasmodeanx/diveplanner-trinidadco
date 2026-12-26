// JB-155, JB-163. Try one Free swim step. Direction is a world-space
// unit vector. Travel, lift and surface are in local feet. Only the eye
// changes on success. Neither the bed query nor the instrument is edited.
function advanceSwimmer(eye, direction, travel, lift, grid, surface, snag, shoreTop) {
  const next = eye.clone().addScaledVector(direction, travel);
  next.y += lift;
  const bottom = grid.surface(next.x, next.z) + 1.4;
  if (next.x > grid.x0 + 8 && next.x < grid.x1 - 8 && next.z > grid.z0 + 8 && next.z < grid.z1 - 8 && bottom < surface - 0.35) {
    next.y = THREE.MathUtils.clamp(next.y, bottom, surface + 1.4);
    const r = snag.worldToLocal(next.clone());
    const { x, y, z } = next;
    // A surfaced eye can be 1.4 ft above the water. Require enough
    // water over the roof for a descent even at the longest frame step
    // (5 ft/s × .12 s). Never lift the swimmer onto a decorative shelf.
    const roof = shoreTop ? Math.max(
      shoreTop(x, z), shoreTop(x - .52, z), shoreTop(x + .52, z),
      shoreTop(x, z - .52), shoreTop(x, z + .52),
    ) : -Infinity;
    const clear = roof + .42 < Math.min(y, surface - .65);
    if (clear && (Math.hypot(r.x, r.z) > 9.6 || r.y > 15.4)) eye.copy(next);
  }
}
if (typeof module !== 'undefined') module.exports = { advanceSwimmer };

// The guided and free cameras borrow one renderer. All coordinates are
// local feet. This module never writes pool settings, drafts or invitations.
globalThis.createCoveLens = function ({
  $,
  scene,
  grid,
  shoreTop,
  marks,
  renderer,
  lake,
  drive,
  scenery,
  snag,
  ambient,
  sun,
  torch,
  free,
  reduced,
  plain,
  night = false,
  skyLight,
  pool,
  anchor,
  swimPair,
  release,
}) {
  const V = THREE.Vector3,
    v = (...p) => new V(...p),
    surface = pool - Site.level.origin;
  const host = $('vista'),
    canvas = renderer.domElement;
  const lens = new THREE.PerspectiveCamera(54, 1, 0.028, 25000);

  const { clamp, smoothstep } = THREE.MathUtils;
  const art = createPixels($('foreground'), plain);
  host.append(canvas);
  canvas.style.filter = '';
  const aim = v(),
    from = v(),
    toward = v(),
    goal = v(),
    look = v();
  let key = '',
    elapsed = 0,
    ambientTime = 0,
    previous = 0,
    dirty = true,
    wetMode = !free,
    visibilityFeet = null,
    lit = true,
    angle = 0.76,
    pitch = -0.14;
  const { x: gx, z: gz } = marks.rocks;
  const f = grid.surface(gx, gz),
    c = grid.surface(gx - 2, gz + 1);
  const point = (...arr) => snag.localToWorld(v(...arr)).toArray();
  const i = marks.inlet;
  const h = Math.max(grid.surface(10, 150), surface);
  const parking = [[18, h + 13, 194], [-9, h + 1, 136]];
  const inLot = (id) => shots[id] === parking;
  const rock = [gx, f + 0.26, gz],
    crab = [gx - 2, c + 0.055, gz + 1];
  const approach = TrinidadGeography.approach(grid, surface, i);
  const contrast = Math.sqrt(-Math.log(0.25));
  // The story returns along the east shelf. Its stop is off that shelf,
  // clear of the bed at low water. The separate plan replay retraces
  // the west approach and uses Site.stopAt instead.
  const stopEye = [230, surface - Site.safety.feet, -750];
  const stopView = [stopEye, [stopEye[0] - 1.3, stopEye[1] + 1.2, stopEye[2] + 3]];
  const cliff = Site.pointExposed(pool)
    ? [[80, surface + 8, -106], [104, grid.surface(104, -74) + 2.9, -74]]
    : [[38, surface + 94, -248], [105, surface, -46]];
  const compass = globalThis.CoveCompass?.create($, marks, grid, v(...point(0, 7, 0)));
  const fork = point(-3.36, 7.03, 1.33);
  const walleye = scenery.walleyeHome;
  const byFish = (x, y, z) => walleye.clone().add(v(x, y, z)).toArray();
  const loose = [byFish(2.1, 1.2, -6.6), byFish(0, .04, 0)];
  // Keep the buddy check clear of the bottom at low pool. Farther
  // down the slope the camera follows the bed, including during the glide.
  const checkY = Math.max(surface - 9, grid.surface(-123, -566) + 4);
  const shots = {
    meet: parking,
    pair: parking,
    october: parking,
    deal: parking,
    catch: parking,
    laugh: parking,
    inlet: [[i.x - 70, surface + 156, i.z - 210], [i.x + 83, surface, i.z + 31]],
    point: cliff,
    float: approach.entry,
    sink: approach.descent,
    check: [[-123, checkY, -566], [-120, checkY - 4, -576]],
    okay: [[-121, checkY, -568], [-118, checkY - 4, -578]],
    wall: [[gx - 18, f + 5.6, gz - 32], [gx - 9, f + 2.5, gz - 23]],
    shells: [[gx - 2.54, c + 1.03, gz + 1.68], [gx - 2.54, c + 0.07, gz + 1.13]],
    claws: [[gx - 1.76, c + 0.56, gz + 1.87], crab],
    shadow: [[gx - 1.22, f + 1.75, gz + 4.5], rock],
    fish: [[gx + .85, f + .94, gz + 2.35], rock],
    away: [[gx + .85, f + .94, gz + 2.35], [gx + 1.04, f + .92, gz - .86]],
    pass: [byFish(-4.5, 3.6, -.55), byFish(.6, 1.5, 6.8)],
    dim: [[-27, grid.surface(-27, -870) + 6, -870], [-23, grid.surface(-23, -885) + 1.5, -885]],
    beam: [point(-4.2, 8.3, 6.9), point(-6.4, 7.45, 3.0)],
    branch: [point(-2.8, 7.4, 5.35), fork],
    trunk: [point(-10, 9, 21), point(0, 7.2, 0)],
    joke: [point(-8, 9, 21), point(0, 7.3, 0)],
    school: [point(6.7, 10.1, 12), point(.3, 8.7, 2.5)],
    sweep: [byFish(-4, 3.2, -7.3), byFish(-1, -1.2, -3.2)],
    loose,
    buddy: loose,
    return: [[gx - .65, grid.surface(gx, gz + 5) + 2.89, gz + 7.78],
      [gx - .1, grid.surface(gx, gz + 5) + .18, gz + 4.92]],
    friend: [[gx - 1.82, c + .73, gz + 1.94], crab],
    hover: stopView,
    rise: stopView,
    sun: approach.ascent,
    oct: approach.back,
    punch: approach.back,
    end: [[i.x - 82, surface + 177, i.z - 206], [i.x + 70, surface, i.z + 40]],
  };
  function orbit(t) {
    const a = 2 * Math.PI * t + 0.4;
    return [point(20 * Math.cos(a), 10, 20 * Math.sin(a)), point(0, 7, 0)];
  }
  function fit() {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    lens.aspect = w / h;
    lens.fov = clamp(THREE.MathUtils.radToDeg(2 * Math.atan(0.415 / lens.aspect)), 48, 87);
    if (key === 'circle' && w < h) lens.fov += 6;
    const deck = free ? 0 : inLot(key)
      ? h <= 480
        ? Math.min(168, h * 0.49)
        : Math.min(244, h * 0.44)
      : $('deck').offsetHeight;
    // Compose macro shots within the exposed area on short, wide phones.
    if (w > h && !free) {
      if (inLot(key)) lens.fov = 68;
      const wideFov = {
        claws: 65,
        friend: 62,
        shells: 57,
        return: 72,
        branch: 72,
        loose: 64,
        buddy: 64,
        pass: 67,
        trunk: 67,
        joke: 67,
        school: 62,
        away: 56,
        beam: 60,
      };
      lens.fov = wideFov[key] || lens.fov;
    }
    // Leave sky between the compass and the ridge on a short phone.
    const nightReturn = night && w > h && (key === 'oct' || key === 'punch');
    if (nightReturn) lens.fov = 80;
    lens.setViewOffset(
      w,
      h,
      w > h && inLot(key) ? -w * 0.186 : key === 'branch' && !plain ? -w * 0.108 : 0,
      nightReturn
        ? h * 0.075
        : Math.min(h * 0.215, deck * 0.45) - (w > h && key === 'return' ? h * 0.059 : 0),
      w,
      h,
    );
    lens.updateProjectionMatrix();
    renderer.setSize(w, h);
    art.fit(w, h, deck, compass?.fit(w, h), (h * lens.projectionMatrix.elements[5]) / 2);
    dirty = true;
  }
  const resize = new ResizeObserver(() => {
    fit();
    // Resizing clears the overlay. Repaint in this frame, including in still mode.
    if (key || free) render(Math.max(previous, performance.now()));
  });
  resize.observe(host);
  resize.observe($('deck'));
  fit();
  const abort = new AbortController(),
    on = (o, k, fn) => o.addEventListener(k, fn, { signal: abort.signal });
  let drag = null;
  const keys = new Set();
  const computer = free && BuddyInstrument.freeSwim();
  let lastReading = '';
  let relocated = true;
  // JB-166–169. Derive the guest instrument from the camera, including time at rest.
  // Projection is costlier than gas integration. Refresh it once per second or on a state change.
  function readComputer(depth, seconds) {
    let sample;
    try {
      sample = computer.step(depth < 1e-9 ? 0 : depth * 0.3048, relocated ? 0 : seconds);
      relocated = false;
    } catch {
      $('cinema').dispatchEvent(new Event('model-return'));
      return true;
    }
    if (sample.end) {
      $('cinema').dispatchEvent(new Event('gas-return'));
      return true;
    }
    const t = Math.floor(sample.seconds);
    const warning = sample.low && sample.metres > 0;
    const metric = $('display-units').value === 'SI';
    const stamp = [t, warning, depth > 0, metric].join('/');
    if (stamp === lastReading) return;
    lastReading = stamp;
    const text = warning ? 'Low gas · Ascend to the surface' : '';
    if ($('swim-warning').textContent !== text) $('swim-warning').textContent = text;
    $('elapsed').textContent = Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
    $('gas-left').textContent = metric
      ? (sample.psi * DiveProfile.psiBar).toFixed(1) + ' bar'
      : Math.ceil(sample.psi) + ' psi';
    const ndl = computer.projection();
    $('no-stop').textContent = ndl.status === 'surface' ? 'Surface'
      : ndl.status === 'capped' ? '≥99 min'
      : ndl.status === 'boundary' ? ndl.minutes + ' min' : 'Limit exceeded';
  }
  on($('diver-cels'), 'load', () => {
    dirty = true;
  });
  on(reduced, 'change', () => {
    dirty = true;
    previous = 0;
  });
  on(document, 'visibilitychange', () => {
    dirty = true;
    previous = 0;
  });
  function input() {
    const starts = [shots.sink, shots.sink, shots.wall, shots.shadow, shots.joke, shots.wall];
    const chart = $('swim-map');
    $('swim-tip').hidden = false;
    for (const id of ['swim-warning', 'elapsed', 'no-stop', 'gas-left']) $(id).textContent = '';
    $('computer').prepend($('depth-pair'));
    if (!compass) $('depth-pair').removeAttribute('aria-hidden');
    // Jump the camera only. The surface, story, and plan retain their own state.
    function place([pos, at]) {
      reset();
      relocated = true;
      lastReading = '';
      lens.position.set(...pos);
      aim.set(...at);
      const d = aim.clone().sub(lens.position).normalize();
      angle = Math.atan2(d.x, -d.z);
      pitch = Math.asin(d.y);
      previous = 0;
      dirty = true;
      chart.close();
    }
    place(starts[anchor] || shots.sink);
    on($('pocket'), 'click', () => {
      reset();
      const canvas = $('pocket-chart');
      const eye = lens.position;
      const depth = surface - eye.y;
      const label = globalThis.CoveCompass?.reading(
        lens.getWorldDirection(v()),
        TrinidadGeography.north,
        depth,
      ).label;
      try {
        CoveAtlas.draw(canvas, pool, {
          focus: null,
          places: ['inlet', 'rocks', 'bluff', 'wall', 'snag'],
          camera: {
            x: eye.x,
            z: eye.z,
            yaw: angle,
            half: Math.atan(1 / lens.projectionMatrix.elements[0]),
            bearing: label || 'ahead',
          },
        });
        canvas.hidden = false;
      } catch {
        canvas.hidden = true;
      }
      const metric = $('display-units').value === 'SI';
      const scale = metric ? 0.3048 : 1;
      const unit = metric ? ' m' : ' ft';
      $('pocket-reading').textContent =
        (canvas.hidden ? 'Map unavailable. ' : '') +
        (depth <= 0 ? 'At the surface' : 'About ' + Math.round(depth * scale) + unit + ' down') +
        (label ? ' · Facing ' + label : '') +
        ' · Lake elevation ' +
        (pool * scale).toFixed(2) +
        unit;
      chart.showModal();
      chart.scrollTop = 0;
    });
    on(chart, 'close', () => {
      dirty = true;
      previous = 0;
    });
    on($('resume-swim'), 'click', () => chart.close());
    on($('reset-v'), 'click', () => place(shots.sink));
    const finds = [shots.return, shots.shadow, shots.joke, shots.friend, shots.loose];
    let discovery = Math.floor(new Date().getMonth() / 3);
    on($('find'), 'click', () => place(finds[discovery++ % finds.length]));
    host.style.touchAction = 'none';
    // JB-163/164. The original pointer owns forward travel until release.
    on(host, 'contextmenu', (event) => event.preventDefault());
    on(host, 'pointerdown', (e) => {
      if (drag || !e.isPrimary || e.button !== 0) return;
      host.setPointerCapture(e.pointerId);
      drag = e;
      $('swim-tip').hidden = true;
    });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
      on(host, type, (e) => {
        if (drag?.pointerId === e.pointerId) drag = null;
      });
    on(host, 'pointermove', (e) => {
      if (drag?.pointerId !== e.pointerId) return;
      angle += (e.clientX - drag.clientX) * 0.006;
      pitch = clamp(pitch - (e.clientY - drag.clientY) * 0.006, -1.42, 1.42);
      drag = e;
      dirty = true;
    });
    function reset() {
      keys.clear();
      drag = null;
      previous = 0;
    }
    on(window, 'blur', reset);
    on(document, 'visibilitychange', reset);
    on($('modal'), 'beforetoggle', reset);
    on($('modal'), 'close', reset);
    on($('settings'), 'toggle', reset);
    on($('definition'), 'close', reset);
    on($('definition'), 'beforetoggle', reset);
    on($('swim-hud'), 'click', reset);
    const keyName = (e) => e.key.length === 1 ? e.key.toLowerCase() : e.key;
    on($('cinema'), 'keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || $('settings').open) return;
      if (['w', 'a', 's', 'd', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'q', 'e'].includes(keyName(e))) {
        $('swim-tip').hidden = true;
        if (!e.repeat) keys.add(keyName(e));
        e.preventDefault();
      }
    });
    on(window, 'keyup', (e) => keys.delete(keyName(e)));
    // JB-185. Visibility affects this swim alone. FogExp2 leaves a quarter of the
    // contrast at the selected distance in local feet. Auto keeps seasonal haze.
    const range = $('swim-range');
    function visibility() {
      const season = CoveWater.sample(surface - lens.position.y, CoveWater.month(true), night);
      const feet = visibilityFeet ?? clamp(Math.round(contrast / season.haze), 2, 20);
      range.value = feet;
      const distance = CoveSettings.length(feet, CoveSettings.metric() ? 1 : 0);
      const text = visibilityFeet === null ? 'Seasonal' : distance;
      $('swim-distance').textContent = text;
      range.setAttribute('aria-valuetext', text);
      $('swim-auto').disabled = visibilityFeet === null;
      dirty = true;
    }
    on(range, 'input', () => {
      visibilityFeet = range.valueAsNumber;
      visibility();
    });
    on($('swim-auto'), 'click', () => {
      visibilityFeet = null;
      visibility();
      range.focus();
    });
    on($('swim-season'), 'change', visibility);
    on($('pocket'), 'click', visibility);
    on($('wet'), 'click', () => {
      wetMode = !wetMode;
      labels();
    });
    on($('lamp'), 'click', () => {
      lit = !lit;
      labels();
    });
    labels();
    function labels() {
      $('lamp').setAttribute('aria-pressed', lit);
      $('wet').setAttribute('aria-pressed', wetMode);
      $('swim-visibility').hidden = !wetMode;
      $('season-tip').hidden = wetMode;
      if (wetMode) visibility();
      dirty = true;
    }
  }
  function move(dt) {
    const k = (...names) => Number(names.some((n) => keys.has(n) || (n === 'ahead' && drag)));
    angle += dt * 1.49 * (k('ArrowRight', 'd') - k('ArrowLeft', 'a'));
    pitch = clamp(pitch + dt * (k('ArrowUp') - k('ArrowDown')), -1.42, 1.42);
    const direction = v(
      Math.sin(angle) * Math.cos(pitch),
      Math.sin(pitch),
      -Math.cos(angle) * Math.cos(pitch),
    );
    const travel = dt * 9 * (k('ahead', 'w') - k('s'));
    const lift = dt * 5 * (k('e') - k('q'));
    advanceSwimmer(lens.position, direction, travel, lift, grid, surface, snag, shoreTop);
    aim.copy(lens.position).addScaledVector(direction, 6);
  }
  if (free) input();
  let duration = 0;
  const farewellHold = 1.25;
  // These are local moves inside a single shot. They never pass through
  // the waterline or pull an earlier foreground into a new conversation.
  const tracks = { sink: approach.glide, wall: [2.75, -0.31, 0.06], dim: [1.9, -0.88, -1.4] };
  function go(id, restore) {
    // A second tap during a glide must reach its own shot immediately.
    const old = key,
      interrupted = elapsed < duration;
    key = id;
    elapsed = restore?.elapsed || 0;
    ambientTime = restore?.ambientTime ?? ambientTime;
    dirty = true;
    const [eye, at] = key === 'circle' ? orbit(0) : shots[key];
    goal.set(...eye);
    look.set(...at);
    duration = 0;
    if (restore && restore.pool === pool) {
      lens.position.fromArray(restore.eye);
      aim.fromArray(restore.aim);
      from.fromArray(restore.from);
      toward.fromArray(restore.toward);
      duration = restore.duration;
    } else if (
      !interrupted &&
      !reduced.matches &&
      // Only glide where both the old and new framing support the action.
      ((old === 'rise' && key === 'sun') || (old === 'punch' && key === 'end'))
    ) {
      from.copy(lens.position);
      toward.copy(aim);
      duration = clamp(goal.distanceTo(from) * 0.052, 0.72, 3.2);
    } else {
      lens.position.copy(goal);
      aim.copy(look);
    }
    lit = true;
    previous = 0;
    fit();
    render(performance.now());
  }
  const catfish = scenery.animals.getObjectByName('Catfish');
  // Draw on the actual rock face. Map a short cross and two turns into
  // the inclined surface, then hold the light until the guest turns.
  function secondLight() {
    if (key === 'sweep') {
      const t = reduced.matches ? 4 : elapsed;
      const arc = Math.PI * 4 * clamp((t - 1.35) / 1.8, 0, 1);
      const dx = 2.25 * (1 - smoothstep(t, 0, 1.35)) - 0.48 * Math.cos(arc);
      const x = aim.x + dx;
      const z = aim.z - 0.38 * Math.sin(arc);
      const hit = v(x, grid.surface(x, z), z);
      lake.buddyLamp(lens.position.clone().add(v(0.65, -0.5, -2.1)), hit);
    }
  }
  // Map a cel's bezel to a ray through the off-centre lens. Both lamps
  // remain independent of the guest switch. Forward swimmers aim away.
  function guideLight(wink, x, y, side, tilt, rear) {
    const depth = rear ? 4.5 : key === 'branch' ? 3.1 : key === 'trunk' ? 11 : 4.2;
    const direction = lens.getWorldDirection(v());
    function plane(u, vY, distance) {
      const ray = v(2 * u - 1, 1 - 2 * vY, 0)
        .unproject(lens)
        .sub(lens.position);
      return ray.multiplyScalar(distance / ray.dot(direction)).add(lens.position);
    }
    const source = plane(x, y, depth);
    const target = plane(x + side * 0.28, y + Math.tan(tilt) * lens.aspect * 0.28, depth + (rear ? 6 : 1.5));
    if (key === 'loose' || key === 'buddy') target.copy(walleye);
    if (key === 'branch') target.fromArray(fork);
    lake.guideLamp(wink, source, target);
  }
  function lightWater() {
    // Unproject the moving glove with the actual off-centre camera. For the
    // other shots the guest holds the torch just outside the lower right edge.
    const lamp = art.bezel(key, elapsed, reduced.matches);
    const [x, y, radius] = lamp?.source ?? [0.74, -1.12, 0.025];
    lens.updateMatrixWorld();
    // Keep the emitter between the viewer and the subject even in a macro insert.
    const reach = Math.min(1.65, aim.distanceTo(lens.position) * 0.42);
    const source = torch.position.set(x, y, 0).unproject(lens);
    source.sub(lens.position).normalize().multiplyScalar(reach).add(lens.position);
    const target = torch.target.position.copy(aim);
    if (key === 'pass') {
      target.x -= 1.4;
      target.y -= 1.3;
    }
    if (key === 'sweep') {
      target.x += 0.95;
      target.y = grid.surface(target.x, target.z);
    }
    if (key === 'loose' || key === 'buddy') target.copy(walleye);
    secondLight();
    if (key === 'wall') target.z -= 1.25;
    if (key === 'beam')
      target.lerp(v(...fork), reduced.matches ? 0.82 : 0.42 + 0.4 * smoothstep(elapsed, 0, 1.1));
    if (key === 'shadow') target.x -= 1.25;
    if (key === 'away') target.lerp(catfish.position, 0.72);
    const height = 2 * Math.tan(THREE.MathUtils.degToRad(lens.fov / 2));
    lake.projectLamp(source, target, radius * reach * height);
    if (lamp) {
      const hit = target.clone().project(lens);
      return { ...lamp, angle: Math.atan2(hit.y - y, (x - hit.x) * lens.aspect) };
    }
  }
  function render(now) {
    if (document.hidden || (free && ($('swim-map').open || $('definition').open || $('settings').open || $('modal').open))) {
      previous = 0;
      return;
    }
    if (!dirty && now - previous < 33) return;
    if (!dirty && reduced.matches && !drag && !keys.size) {
      if (free && previous) readComputer(surface - lens.position.y, Math.max(0, now - previous) / 1000);
      previous = now;
      return;
    }
    const active = previous ? Math.max(0, (now - previous) / 1000) : 0;
    const dt = Math.min(active, 0.12);
    previous = now;
    dirty = false;
    elapsed += dt;
    if (!reduced.matches) ambientTime += dt;
    const worldTime = reduced.matches ? 0 : ambientTime;
    const time = reduced.matches ? 0 : elapsed;
    if (free) move(dt);
    else if (key === 'loose') {
      const u = reduced.matches ? 1 : smoothstep(time, 0, 1.35);
      lens.position.lerpVectors(v(...byFish(-7.4, 3.2, -3.5)), goal, u);
    } else if (key === 'circle') {
      const [eye, at] = orbit(reduced.matches ? 0.17 : Math.min(1, elapsed / 12));
      lens.position.set(...eye);
      aim.set(...at);
    } else if (duration) {
      const delay = key === 'end' ? farewellHold : 0;
      const u = reduced.matches ? 1 : smoothstep(elapsed, delay, duration + delay);
      lens.position.lerpVectors(from, goal, u);
      aim.lerpVectors(toward, look, u);
    }
    if (!free && tracks[key]) {
      const offset = v(...tracks[key]).multiplyScalar(reduced.matches ? 0 : smoothstep(time, 0, 3.4));
      lens.position.copy(goal).add(offset);
      aim.copy(look).add(offset);
    }
    if (key === 'away') aim.fromArray(rock).lerp(look, reduced.matches ? 1 : smoothstep(time, 0.3, 3.25));
    const eye = lens.position;
    eye.y = Math.max(eye.y, grid.surface(eye.x, eye.z) + 0.23);
    // In landscape, keep the tree to one side of the two faces.
    lens.lookAt(inLot(key) && lens.aspect > 1 ? v(-10, h + 1, 121) : aim);
    const depth = surface - eye.y,
      wet = depth > 0,
      lakeWater = wet && wetMode;
    if (free) {
      if (readComputer(depth, active)) return;
      $('lamp').disabled = !wet;
    }
    const month = CoveWater.month(free);
    const sample = CoveWater.sample(depth, month, night);
    if (free && lakeWater && visibilityFeet !== null)
      sample.haze = sample.swimHaze = contrast / visibilityFeet;
    const fog = wet ? (lakeWater ? sample.color : 0x358697) : 0x88cddc;
    skyLight?.(lens, !wet, night);
    scene.background.setHex(night ? (wet ? 0x071e29 : 0x091632) : fog);
    lake.light(lakeWater || !wet ? 1 : 0, wet ? lit : night, wet, false, !free, night);
    const wide = !free && ['joke', 'trunk', 'circle', 'school'].includes(key);
    if (lakeWater && !wide) {
      lake.conditions(sample);
      scene.background.copy(lake.uniforms.waterTint.value);
    }
    scene.fog.color.copy(scene.background);
    scene.fog.density = wet ? (lakeWater ? (key === 'shadow' ? 0.302 : sample.haze) : 0.011) : 0.0009;
    // Preserve the light spot as the ambient exposure falls on the drop.
    const daylight = 0.09 + 0.91 * sample.light;
    const exposure =
      key === 'dim'
        ? 0.86 - 0.24 * (reduced.matches ? 1 : smoothstep(time, 0, 3.4))
        : lit
          ? Math.max(0.94, daylight)
          : daylight;
    canvas.style.filter =
      night && !wet ? 'brightness(.76) saturate(.75)' : lakeWater ? 'brightness(' + exposure + ')' : '';
    // Allow enough light to read the silhouette during the cinematic orbit.
    if (wide) lake.uniforms.natural.value = 0.27;
    scenery.update(
      worldTime,
      surface,
      key,
      reduced.matches ? 4 : elapsed,
      free ? eye : null,
      reduced.matches,
    );
    const lamp = wet && lit ? lightWater() : undefined;
    torch.intensity =
      wet && lit
        ? ['away', 'fish', 'return', 'shadow', 'loose', 'buddy', 'pass'].includes(key)
          ? 0.58
          : Math.min(3.1, 0.55 * aim.distanceTo(eye))
        : 0;
    ambient.intensity = night ? (wet ? 0.44 : 0.38) : wet ? 0.75 : 0.63;
    sun.intensity = night ? 0.16 : wet ? 0.48 : 0.76;
    if (lakeWater && !wide) {
      ambient.intensity *= 0.24 + 0.76 * sample.light;
      sun.intensity *= sample.light;
    }
    scenery.boats.visible = !wet;
    scenery.treesLayerGroup.visible = !wet;
    snag.visible = free || ['beam', 'branch', 'trunk', 'joke', 'circle', 'school'].includes(key);
    // Keep the passing car out of the conversation.
    drive(inLot(key) ? 0 : worldTime, surface);
    lake.update(worldTime, eye.y);
    lens.updateMatrixWorld();
    const hold = key === 'end' && duration && !reduced.matches && time < farewellHold;
    // The eye is just above the water during the surface conversations.
    if (free || hold || (!inLot(key) && !['inlet', 'point', 'end'].includes(key))) {
      if (compass) compass.paint(lens, depth, snag.visible && key !== 'beam' && key !== 'branch', month);
      else if (free) {
        // The optional heading strip can fail separately from the guest computer.
        const metric = $('display-units').value === 'SI';
        const feet = Math.max(0, depth);
        const length = Math.round(feet * (metric ? 0.3048 : 1));
        const temperature = CoveWater.temperature(feet, month, metric);
        const reading = '≈' + length + (metric ? ' m' : ' ft');
        const water = temperature + (metric ? '°C' : '°F');
        if ($('view-depth').textContent !== reading) $('view-depth').textContent = reading;
        if ($('water-temp').textContent !== water) $('water-temp').textContent = water;
      }
    } else compass?.hide();
    art.paint(
      hold ? 'thanks' : key,
      time,
      elapsed,
      wet,
      lit,
      reduced.matches,
      lamp,
      guideLight,
      night,
    );
    if (free) swimPair(lens, active);
    renderer.render(scene, lens);
  }
  function end() {
    compass?.hide();
    abort.abort();
    if (free) {
      $('depth-pair').setAttribute('aria-hidden', 'true');
      $('instruments').append($('depth-pair'));
      $('swim-map').close();
      $('definition').close();
    }
    resize.disconnect();
    const state = {
      eye: lens.position.toArray(),
      aim: aim.toArray(),
      from: from.toArray(),
      toward: toward.toArray(),
      pool,
      elapsed,
      ambientTime,
      duration,
    };
    release();
    return state;
  }
  return { go, render, end };
};
globalThis.createCoveLens.terrainEdition = 4;
