// Display coordinates in feet, east/up/south. No route or depth goes into a plan.
const Site = (() => {
  // The swim, views and both tiles must describe the same bed, even
  // when the browser gets files from two releases during an update.
  const terrainEdition = 4;
  // An older controller knows only the site ID. If this script reaches
  // its older HTML, let that controller use its normal update recovery.
  const page = typeof document === 'undefined' ? null : document.getElementById('edition-label');
  const matchesTerrain = (...parts) => parts.every((part) => part?.terrainEdition === terrainEdition);
  // Feet NGVD 29. The recreation pool and a dated comparison are independent of the pin.
  const level = Object.freeze({ min: 6170, max: 6190, reference: 6177.53, comparison: 6181.32, origin: 6120 });
  // JB-144. Gravel tip at (105, -86) on the illustrated tile.
  // Retire the waving group together when water reaches the point.
  const pinExposed = pool => pool < level.origin + 57.98;
  const pointExposed = pool => pool < level.origin + 58.276;
  const altitudeFt = Math.round(level.reference);
  // Standard atmosphere estimate, rounded to hundredths of a bar absolute. Never a live reading.
  const stationBar = 0.81;
  const snag = Object.freeze({ x: 38, z: -988 });
  const garden = Object.freeze({ x: -90, z: -590 });
  const walleye = Object.freeze({ x: 69, z: -768 });
  const shelf = Object.freeze({ x: 71, z: -756 });
  // Local feet. Stay west of the rock garden on the way out, then circle
  // the tree above the estimated bottom. Only the shallows follow the pool.
  const tilt = 0.395;
  const arc = (a) => [snag.x + 19.5 * Math.cos(a), 31.1 + 1.45 * Math.sin(a + tilt), snag.z + 19.5 * Math.sin(a)];
  const knots = [
    [0, -158, 53.53, -285],
    [0.065, -158, 50.25, -669],
    [0.14, -66, 41.15, -945],
    [0.245, -27, 35.53, -979],
    [0.312, 1, 34.55, -969],
    [0.36, ...arc(Math.PI / 2)],
  ];
  // Travel the exact same curve home. The tilted circle follows the model slope.
  const circuitExtrema = Object.freeze([0.36, 0.5].map((t) => t + (0.28 * tilt) / (2 * Math.PI)));
  function route(t) {
    if (t <= 0.36) return interpolate(t);
    if (t >= 0.64) return interpolate(1 - t);
    const a = Math.PI / 2 - (2 * Math.PI * (t - 0.36)) / 0.28;
    return arc(a);
  }
  function facing(t, pool) {
    const start = position(Math.max(0, t - 0.009), pool);
    const end = position(Math.min(1, t + 0.009), pool);
    const dir = end.map((v, i) => v - start[i]);
    // Look inward through the circuit. Turn back toward the inlet on departure.
    const [x, y, z] = position(t, pool);
    const blend = Math.min(1, Math.max(0, Math.min((t - 0.31) / 0.05, (0.69 - t) / 0.05)));
    return dir.map((v, i) => v * (1 - blend) + [snag.x - x, 28.5 - y, snag.z - z][i] * 0.32 * blend);
  }
  function position(t, pool = level.reference) {
    const point = route(t);
    const submergence = level.reference - level.origin - point[1];
    const shallow = Math.max(0, Math.min(1, (24.6 - submergence) / 19));
    const change = pool - level.reference;
    point[1] += change * shallow;
    // The exposed flat gets much wider at low water. Ease offshore with the shallows.
    point[2] += (change < 0 ? 43 : 14) * change * shallow * shallow;
    // Allow more room for the 15 ft stop as the pool drops.
    // Move the approach offshore without offsetting the circuit.
    const leg = Math.min(t, 1 - t);
    if (change < 0 && leg < 0.36)
      point[2] += 18 * change * Math.sin(Math.PI * leg / 0.36) ** 2;
    return point;
  }
  // Cubic route knots are for shape, not speed. Build one cumulative
  // horizontal distance scale per water level, shared by both replays,
  // the route dashes and the independent swimmers. Units are feet.
  function distances(pool = level.reference) {
    // Multiples of 1,000 include each transition and both ends of the circle.
    const count = 4000;
    const feet = new Float64Array(count + 1);
    let previous = position(0, pool);
    for (let i = 1; i <= count; i++) {
      const next = position(i / count, pool);
      feet[i] = feet[i - 1] + Math.hypot(next[0] - previous[0], next[2] - previous[2]);
      previous = next;
    }
    const total = feet[count];
    function at(t) {
      if (t <= 0) return 0;
      if (t >= 1) return total;
      const i = Math.floor(t * count);
      return feet[i] + (t * count - i) * (feet[i + 1] - feet[i]);
    }
    function fraction(distance) {
      if (distance <= 0) return 0;
      if (distance >= total) return 1;
      let lo = 0, hi = count;
      while (hi - lo > 1) {
        const mid = (hi + lo) >> 1;
        if (feet[mid] <= distance) lo = mid;
        else hi = mid;
      }
      return (lo + (distance - feet[lo]) / (feet[hi] - feet[lo])) / count;
    }
    return { at, fraction, total };
  }
  function interpolate(t) {
    if (t <= 0) return knots[0].slice(1);
    if (t >= 0.36) return knots.at(-1).slice(1);
    const end = knots.findIndex((p) => p[0] >= t);
    const a = knots[end - 1],
      b = knots[end],
      f = (t - a[0]) / (b[0] - a[0]);
    const prev = knots[end - 2] || a,
      next = knots[end + 1] || b;
    return [1, 2, 3].map((i) => {
      const m = ((b[i] - prev[i]) / (b[0] - prev[0])) * (b[0] - a[0]);
      const n = ((next[i] - a[i]) / (next[0] - a[0])) * (b[0] - a[0]);
      return (
        a[i] * (1 - 3 * f * f + 2 * f * f * f) +
        m * f * (1 - f) * (1 - f) +
        b[i] * f * f * (3 - 2 * f) +
        n * f * f * (f - 1)
      );
    });
  }
  // Landscape replay: north points right. Both layers and the cursor use
  // this single transform (240 by 106 2/3 SVG units, 3 pixels per unit).
  const replay = Object.freeze({
    point: ({ x, z }) => [19 - z / 5, 62 + x / 5],
    local: (u, v) => [(v / 3 - 62) * 5, (19 - u / 3) * 5],
  });
  const stops = [
    ['South Shore', 'Lake pin', 'The pin stays put as the lake rises. At the starting level it’s near the waterline.',
      'parking', 'MapPin', 'See the pale track beside the lake? Our pin is near the point.'],
    ['Water’s edge', 'Shore entry', 'Here’s the waterline in this view. Check the actual entry and exit together on site.',
      'inlet', 'Waves', 'Watch the waterline move. Check the real entry and exit together at the lake.'],
    ['The point', 'Gravel spit', 'The narrow tip of land east of the pin separates two curves in the shore.',
      'bluff', 'Mountain', 'Look for the folks waving on the point. How much of the gravel is above water?'],
    ['Rock garden', 'Catfish and crayfish', 'We made up this garden for the story. Can you spot the catfish in the shadows?',
      'rocks', 'Fish', 'Slow down a second. See those whiskers?'],
    ['Sunken tree', 'A school in the branches', 'Look for a fork in the trunk. The tree is part of our story. Its location is imaginary.',
      'snag', 'Trees', 'I count two branches. Wait a second. Is one of them swimming?'],
    ['Shale shelf', 'Layers along the slope', 'Follow the stripes in the rock down the slope. These layers are illustrated.',
      'wall', 'Waves', 'See the pale bands against the dark shale? We made these ledges up for the story.'],
    ['Restroom', 'South Shore Trailhead', 'Colorado Trail Explorer lists bathrooms at South Shore Trailhead. Check seasonal access with the park.',
      'restroom', 'House', 'The trailhead is inland, south of our lake pin. Check with the park before counting on the restrooms.'],
  ];
  // JB-067. Distances in feet, playback in seconds. Locate the final
  // ascent on the return route so its tangent remains well defined.
  const safety = Object.freeze({ feet: 15, seconds: 180, speed: 30 });
  function stopAt(pool) {
    if (!Number.isFinite(pool) || pool < level.min || pool > level.max) return null;
    const depth = (t) => pool - level.origin - position(t, pool)[1];
    let a = 0.64,
      b = 1;
    if (!(depth(a) > safety.feet && depth(b) < safety.feet)) return null;
    for (let i = 0; i < 36; i++) {
      const mid = (a + b) / 2;
      if (depth(mid) > safety.feet) a = mid;
      else b = mid;
    }
    return b;
  }
  const travelSeconds = 55;
  function advanceSwim(t, elapsed, delta, stop) {
    // Bound camera travel on a slow frame. Once the stop is visible,
    // count all active playback time until the clock finishes.
    const maxTravel = 0.18;
    if (t !== stop) delta = Math.min(delta, maxTravel);
    if (stop !== null && t <= stop && elapsed < safety.seconds && t + delta / travelSeconds >= stop) {
      const seconds = elapsed + (delta - (stop - t) * travelSeconds) * safety.speed;
      if (seconds < safety.seconds) return { t: stop, elapsed: Math.max(0, seconds) };
      t = stop;
      delta = (seconds - safety.seconds) / safety.speed;
      elapsed = safety.seconds;
    }
    return { t: Math.min(1, t + Math.min(delta, maxTravel) / travelSeconds), elapsed };
  }
  const chapters = [
    [0, 'Off South Shore'],
    [0.025, 'Shallows'],
    [0.065, 'Past the rocks'],
    [0.14, 'Down the slope'],
    [0.335, 'Sunken tree'],
    [0.415, 'Around the branches'],
    [0.641, 'Back up the slope'],
    [0.915, 'The shallows'],
    [1, 'Back at South Shore'],
  ];
  const chapter = (t) => chapters.filter((p) => p[0] <= t).at(-1)[1];
  // Artistic screen brightness for a murky day. Feet below the simulated
  // waterline in, unitless multiplier out. Never a visibility or dive limit.
  function daylight(feet) {
    if (!Number.isFinite(feet)) return 1;
    return Math.pow(1 - Math.min(60, Math.max(0, feet)) / 60, 1.25);
  }
  return {
    id: !page || page.title === 'Trinidad 4' ? 'trinidad-co' : null,
    terrainEdition,
    matchesTerrain,
    stationBar,
    altitudeFt,
    pinExposed,
    pointExposed,
    level,
    snag,
    garden,
    shelf,
    walleye,
    replay,
    position,
    distances,
    facing,
    stops,
    chapter,
    knots,
    circuitExtrema,
    daylight,
    safety,
    stopAt,
    advanceSwim,
    travelSeconds,
  };
})();
if (typeof module !== 'undefined') module.exports = Site;
