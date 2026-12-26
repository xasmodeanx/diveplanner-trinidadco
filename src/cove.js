// JB-078. Adapt the illustration to an elapsed profile. Coordinates are local
// feet east/south. The reference pool is independent of the Explore slider.
const CoveProfile = ((site, engine) => {
  'use strict';
  // Older pages used fixed leg times. Leave their optional replay
  // unavailable if a newer route builder arrives without its distance scale.
  if (site.terrainEdition !== 4 || typeof site.distances !== 'function') return;
  const pool = site.level.reference;
  const stop = site.stopAt(pool);
  const distance = site.distances(pool);
  const hold = site.safety.seconds / 60;
  const fits = (min) =>
    Number.isFinite(min) && min >= 20 && min <= 45 && Math.abs(min * 60 - Math.round(min * 60)) < 1e-8;
  function compile(total, oxygen, stationBar, divers) {
    if (!distance || !fits(total) || stop === null || !(stop > 0.86 && stop < 1))
      throw new RangeError('Expected 20–45 minutes in whole seconds and a return stop');
    // One minute at each end, five at the tree, three stationary.
    // Split the remaining whole seconds across the moving legs by
    // distance. This includes the long shallows AFTER the stop.
    const circuit = 5;
    const seconds = Math.round((total - 2 - circuit - hold) * 60);
    const out = distance.at(.36);
    const home = distance.at(.64);
    const travel = distance.total - (home - out);
    const elapsed = feet => Math.round(seconds * feet / travel) / 60;
    const outbound = t => 1 + elapsed(distance.at(t));
    const inbound = t => 1 + circuit + elapsed(out + distance.at(t) - home);
    const stages = [
      [0, 0, 'Descent off shore'],
      [1, 0, 'Swim out'],
      [outbound(.14), .14, 'Down the slope'],
      [outbound(.245), .245, 'Toward the tree'],
      [outbound(.36), .36, 'Circle the tree'],
      [inbound(.64), .64, 'Turn for home'],
      [inbound(.755), .755, 'Back up the slope'],
      [inbound(.86), .86, 'Rise to stop'],
      [inbound(stop), stop, 'Safety stop', 'hold'],
      [inbound(stop) + hold, stop, 'Final ascent'],
      [total - 1, 1, 'Back at South Shore'],
      [total, 1, 'Surface'],
    ].map(([min, t, name, kind]) => Object.freeze({ min, t, name, kind }));
    const track = [];
    function sample(min, t, feet) {
      const [x, y, z] = site.position(t, pool);
      track.push(Object.freeze({ min, x, z, feet: feet ?? pool - site.level.origin - y }));
    }
    for (const [i, a] of stages.entries()) {
      const b = stages[i + 1];
      sample(a.min, a.t, i === 0 || !b ? 0 : a.t === stop ? site.safety.feet : undefined);
      if (!b || b.t === a.t) continue;
      // Preserve the bends, the far side and both depth extremes of the tilted loop.
      const splits = new Set(site.knots.flatMap(([t]) => [t, 1 - t]));
      if (a.t === 0.36) for (const t of site.circuitExtrema) splits.add(t);
      // Spend more of the 512-point budget on the sharper approach
      // bends. The 19.5 ft circle needs only 68 chords for <0.03 ft error.
      const density = a.t === 0.36 ? 240 : 590;
      const count = Math.ceil((b.t - a.t) * density);
      for (let j = 1; j < count; j++) splits.add(a.t + ((b.t - a.t) * j) / count);
      for (const t of [...splits].sort((l, r) => l - r)) {
        if (t <= a.t + 1e-6 || t >= b.t - 1e-6) continue;
        const fraction = (distance.at(t) - distance.at(a.t)) / (distance.at(b.t) - distance.at(a.t));
        const min = a.min + (b.min - a.min) * fraction;
        if (min - track.at(-1).min > 1e-6) sample(min, t);
      }
    }
    const profile = engine.compile({
      knots: track.map((p) => [p.min, p.feet]),
      unit: 'ft',
      oxygen,
      stationBar,
      divers,
    });
    // Read position on the very same linear segment used to integrate demand.
    function at(min) {
      const frame = profile.at(min);
      const a = track[frame.index],
        b = track[frame.index + 1],
        f = (min - a.min) / (b.min - a.min);
      return { ...frame, x: a.x + (b.x - a.x) * f, z: a.z + (b.z - a.z) * f };
    }
    return Object.freeze({ ...profile, at, track: Object.freeze(track), stages: Object.freeze(stages) });
  }
  return { terrainEdition: 4, compile, fits };
})(
  typeof module !== 'undefined' ? require('./site.js') : Site,
  typeof module !== 'undefined'
    ? require('./profile.js')
    : typeof DiveProfile === 'undefined'
      ? null
      : DiveProfile,
);
if (typeof module !== 'undefined') module.exports = CoveProfile;
