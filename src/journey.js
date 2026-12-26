// A guest-paced set of views, separate from the route and the worksheet.
// The scene owns the render loop. Only this dialog owns the sound.
globalThis.createJourney = function createJourney($, scene, reduced) {
  const dialog = $('outing-trip'),
    picture = $('trip-frame'),
    sound = $('trip-sound');
  let page = 0, trip, audio;
  const steps = [
    [
      'South Shore',
      'Bubbles',
      'Your guide picks the meeting spot. For this little tour, let’s start at the South Shore pin.',
      'Find the waterline',
    ],
    [
      'The waterline',
      'Wink',
      'The lake rises and falls. We’ll choose our entry together when we get here.',
      'Down to the water',
    ],
    [
      'At the surface',
      'Bubbles',
      'Look back at the gravel point. When we face shore, it’s on our left.',
      'Slip underwater',
    ],
    [
      'Below the ripples',
      'Wink',
      'See those white fins? That’s Bubbles. I can pick him out anywhere.',
      'Find the rocks',
    ],
    [
      'Among the rocks',
      'Bubbles',
      'Think that’s a shadow? Take a look at the whiskers.',
      'Look for the tree',
    ],
    [
      'The sunken tree',
      'Wink',
      'See the little school of fish? We gave them a tree to hide in for this tour.',
      'Back to the surface',
    ],
    [
      'Daylight again',
      'Wink',
      'There’s our strip of gravel again. I love that first look at shore after a swim.',
      'Back to the cars',
    ],
    [
      'Two buddies, two stories',
      'Bubbles',
      'I came for the tree. I’m still thinking about that catfish. What would you tell your buddy?',
      'Finish',
    ],
  ];
  function silence() {
    const active = audio;
    audio = null;
    sound.setAttribute('aria-pressed', 'false');
    sound.textContent = 'Sound off';
    if (active) {
      active.gain.disconnect();
      active.ctx.close().catch(() => {});
    }
  }
  // Filtered noise with a soft swell. Generate locally on an explicit gesture.
  async function listen() {
    if (audio) return silence();
    let ctx;
    try {
      ctx = new AudioContext();
      const gain = ctx.createGain();
      audio = { ctx, gain };
      sound.textContent = 'Starting sound…';
      await ctx.resume();
      if (audio?.ctx !== ctx) return;
      const noise = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
      const data = noise.getChannelData(0);
      for (let i = 0; i < data.length; i++)
        data[i] = (Math.random() * 2 - 1) * (0.6 - 0.39 * Math.cos((2 * Math.PI * i) / data.length));
      const src = ctx.createBufferSource(),
        filter = ctx.createBiquadFilter();
      audio.filter = filter;
      filter.frequency.value = page >= 3 && page <= 5 ? 360 : 1250;
      gain.gain.value = 0.085;
      src.buffer = noise;
      src.loop = true;
      src.connect(filter).connect(gain).connect(ctx.destination);
      src.start();
      sound.textContent = 'Sound on';
      sound.setAttribute('aria-pressed', 'true');
    } catch {
      if (ctx && audio?.ctx !== ctx) return;
      silence();
      sound.textContent = 'Sound unavailable';
    }
  }
  function exit() {
    if (!trip) return;
    silence();
    trip.end();
    trip = null;
    dialog.close();
  }
  function turn(index) {
    page = index;
    if (page === steps.length) return exit();
    const [title, speaker, line, action] = steps[page];
    // The pin goes underwater just before the tip of the point.
    const level = $('pool').valueAsNumber;
    const high = page === 0 ? !Site.pinExposed(level) : !Site.pointExposed(level);
    const covered = {
      0: 'Our pin is underwater in this view. Let’s start by looking down at South Shore.',
      2: 'See how far up the shore the water goes? It’s covered the point east of the pin.',
      6: 'There’s South Shore again. Look how much of the gravel is under water.',
      7: 'I came for the tree. I’m still thinking about that catfish. What caught your eye?',
    };
    $('trip-count').textContent = page + 1 + ' / ' + steps.length;
    $('trip-title').textContent = title;
    $('trip-speaker').textContent = speaker + '   ';
    $('trip-line').textContent = high && covered[page] ? covered[page] : line;
    $('trip-next').textContent = high && page === 6 ? 'Back to shore' : action;
    $('trip-back').disabled = page === 0;
    if (audio?.filter)
      audio.filter.frequency.setTargetAtTime(
        page >= 3 && page <= 5 ? 360 : 1250,
        audio.ctx.currentTime,
        0.25,
      );
    trip.show(page, reduced.matches, speaker === 'Wink', $('trip-face'));
    $('trip-title').focus({ preventScroll: true });
    dialog.scrollTop = 0;
  }
  $('trip-next').onclick = () => turn(page + 1);
  $('trip-back').onclick = () => turn(page - 1);
  sound.hidden = typeof AudioContext === 'undefined';
  sound.onclick = listen;
  dialog.oncancel = (e) => {
    e.preventDefault();
    exit();
  };
  $('trip-exit').onclick = exit;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) exit();
  });
  window.addEventListener('pagehide', exit);
  reduced.addEventListener('change', exit);
  $('trip-open').onclick = () => {
    if (trip || $('trip-open').hidden) return;
    dialog.showModal();
    trip = scene.visit(picture);
    turn(0);
  };
  return { exit };
};

// World feet, x east and z south. These are camera compositions. No trail,
// entry point or underwater bearing is inferred from the connecting shots.
globalThis.visitShots = function visitShots(marks, grid, y) {
  const { inlet, rocks, snag } = marks;
  const level = Site.level.origin + y;
  const [sx, sy, sz] = Site.position(0, level);
  const h = grid.surface(rocks.x, rocks.z);
  const tree = grid.surface(snag.x, snag.z);
  return [
    [[-76, y + 100, 238], [0, y + 4, 92]],
    [[inlet.x - 73, y + 127, inlet.z - 173], [61, y, 21]],
    [[sx, y + 2, sz - 27], [21, y + 5, 6]],
    [[sx, sy + 2, sz - 12], [sx, sy, sz]],
    [[rocks.x + 1, h + 1.1, rocks.z + 2.6], [rocks.x, h + .25, rocks.z]],
    [[snag.x + 10, tree + 10, snag.z + 19], [snag.x, tree + 7.7, snag.z]],
    [[sx, y + 9, sz], [inlet.x, y + 5, inlet.z]],
    [[51, y + 79, 258], [0, y + 5, 124]],
  ];
};
