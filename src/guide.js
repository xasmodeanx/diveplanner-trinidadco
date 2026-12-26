// JB-B6-1/2/3. Read-only views of one edition. Never consult form fields or local storage.
const DiveGuide = (() => {
  function when(e) {
    const date = new Date(e.date + 'T12:00:00Z').toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    });
    if (!e.time) return date;
    const [hour, minute] = e.time.split(':');
    return date + ' · ' + (+hour % 12 || 12) + ':' + minute + (+hour >= 12 ? ' PM' : ' AM') + ' MT';
  }

  // Approximate solar elevation for scene lighting only. Resolve civil time at
  // the site, independent of the viewer's timezone. Missing times use daylight.
  function dark(site, e) {
    if (!e?.time || e.status === 'Canceled') return false;
    const clock = new Intl.DateTimeFormat('en-GB', {
      timeZone: site.timezone,
      hour: '2-digit',
      minute: '2-digit',
    });
    const noon = Date.parse(e.date + 'T12:00Z');
    const [hh, mm] = clock.format(noon).split(':').map(Number);
    const [h, m] = e.time.split(':').map(Number);
    const minutes = h * 60 + m + (12 - hh) * 60 - mm;
    const day = 1 + (noon - Date.parse(e.date.slice(0, 4) + '-01-01T12:00Z')) / 86400000;
    const rad = Math.PI / 180;
    const declination = 23.44 * rad * Math.sin(((day - 81) * 2 * Math.PI) / 365.25);
    const phase = ((day - 81) * 2 * Math.PI) / 364;
    const correction = 9.87 * Math.sin(2 * phase) - 7.53 * Math.cos(phase) - 1.5 * Math.sin(phase);
    const angle = ((minutes + correction) / 4 + site.longitude - 180) * rad;
    return (
      Math.sin(site.latitude * rad) * Math.sin(declination) +
        Math.cos(site.latitude * rad) * Math.cos(declination) * Math.cos(angle) <
      0
    );
  }

  const directions = (to) => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(to);
  function mount(site, $, el, level, setUnits, showCodes) {
    const root = $('itinerary');
    const pin = directions(site.latitude + ',' + site.longitude);
    // The meeting can be elsewhere. Show the point on the welcome
    // screen and keep driving directions beside the parking advice.
    $('meet-pin').href = 'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent(site.latitude + ',' + site.longitude);
    let repaint, updateValues;
    function refreshUnits() {
      updateValues?.();
      const rule = $('flag-distance');
      if (rule) rule.textContent = site.safety(CoveSettings.metric());
      refreshMap();
    }
    function refreshMap() {
      repaint?.();
    }
    function link(parent, title, url, inline = false) {
      Object.assign(el('a', inline ? title : title + ' ↗', parent), {
        href: url,
        target: '_blank',
        rel: 'noopener noreferrer',
      });
    }
    // JB-060. Keep every section readable in order. Hashes belong to the outing.
    function display(received, source, proof = false) {
      const e = received || site.standard;
      // All parts of a proof initially use the recipient's proposed units.
      // Later display changes update this copy, including late map repaints.
      let units = proof ? e.system : $('display-units').value;
      const canceled = e.status === 'Canceled';
      root.replaceChildren();
      repaint = updateValues = null;
      if (canceled) {
        el('small', 'Canceled · ' + when(e), root);
        el('h1', 'Outing canceled', root);
        if (e.host) el('strong', e.host, root);
        el('p', Outing.cancellation, root);
        return;
      }
      const night = dark(site, e);
      const cover = el('div', '', root, 'plan-cover');
      Object.assign(el('img', '', cover), {
        src: 'assets/lake.svg?v=Trinidad4' + (night ? '#moon' : ''),
        alt: '',
      });
      cover.dataset.step = '0';
      const badge = el(
        'small',
        !received
          ? 'Example dive'
          : (source === 'Your preview' ? 'Preview · ' : '') + (e.time ? 'Meet · ' : '') + when(e),
        cover,
      );
      if (!received) badge.id = 'sample-label';
      el(
        'h1',
        e.goal === 'Shore orientation'
          ? 'Our walk along the shore'
          : e.goal === 'To discuss'
            ? 'Our visit to the lake'
            : received ? 'Our dive at Trinidad Lake' : 'Our day at Trinidad Lake',
        cover,
      );
      function chapter(label, title, copy) {
        const block = el('article', '', root, 'stop-card');
        el('small', label, block);
        el('h2', title, block);
        if (copy) el('p', copy, block);
        return block;
      }
      function logButton(parent) {
        const button = el('button', 'MySSI QR codes', parent, 'primary wide');
        button.id = 'codes';
        button.onclick = showCodes;
      }
      // JB-189. Getting ready and entering the park are separate from
      // the meeting the organizer actually chose.
      const shore = e.goal === 'Shore orientation';
      if (!shore) {
        const kit = chapter('Before you leave', 'Need gear or tanks?');
        const rental = el('p', 'Reserve rentals and tanks with ', kit);
        link(rental, site.shop, site.shopUrl, true);
        rental.append(' and pick them up before heading to the lake.');
        const list = el('ul', '', kit, 'packing');
        for (const [label, items] of [
          ['Scuba kit', 'Mask, snorkel, fins, boots, regulators, BCD, weights, a full tank, dive computer and surface marker buoy (SMB).'],
          ['Light and cutting tool', 'Bring a dive torch and a line cutter for fishing line.'],
          ['Exposure protection', 'Ask about the water temperature at depth. Choose a wetsuit or drysuit, hood and gloves for the conditions and your training.'],
        ]) {
          const item = el('li', '', list);
          el('strong', label, item);
          item.append(items);
        }
        link(kit, 'Directions to the shop', directions(site.shop + ', ' + site.address));
      }
      const park = chapter('At the park', 'Passes & parking');
      const access = el('p', 'If your vehicle has a ', park);
      link(access, 'Keep Colorado Wild Pass', site.wildPass, true);
      access.append(' linked to its plate, show your registration with the CPW logo or your digital pass. If you need a day pass, check the park’s current prices and purchase options.');
      link(park, site.passLabel, site.park);
      el('p', 'Use the South Shore entrance. The visitor center is across the lake. Check access, parking and closures with the park at ' + site.parkOffice + '.', park);
      link(park, 'Restrooms · South Shore Trailhead', site.trailhead);
      const meet = chapter(
        'Meet the group',
        received ? e.meet || 'Check with your guide for the meeting point.' : site.meeting,
      );
      meet.dataset.step = '0';
      if (received && !e.time) el('p', 'Check with your guide for the meeting time.', meet);
      if (!received) {
        el('p', site.crew, meet);
        el('p', 'Confirm the date, time and a dry meeting spot with your guide.', meet);
      }
      if (e.host || e.message) {
        const welcome = el('blockquote', '', meet);
        if (e.host) el('strong', e.host, welcome);
        if (e.message) el('p', e.message, welcome);
      }
      if (received) {
        el('p', 'Confirm the meeting address with your guide before leaving.', meet, 'fine');
        el('h3', 'Dive site', meet);
      }
      el('p', 'Water can cover the pin. Park where signs allow and check the entry with your guide.', meet, 'fine');
      link(meet, site.meeting + ' · Google Maps', pin);
      const route = chapter(
        'At the water',
        e.goal === 'To discuss' ? 'Choosing a route' : (Outing.goalLabel?.(e.goal) ?? e.goal),
        site.route[e.goal],
      );
      route.dataset.step = '1';
      const goal = e.goal;
      if (goal !== 'Shore orientation') el('p', night ? site.afterDark : site.conditions, route);
      if (!shore) {
        const values = chapter(
          'At the briefing',
          'Proposed dive',
          'Check your computer’s altitude settings. Agree on limits with your guide at the lake.',
        );
        values.dataset.step = '2';
        if (e.profile.duration && e.profile.turn && !Outing.issue(e.profile) && !e.swim)
          el('p', 'The gas estimate assumes a turn at ' + (+e.profile.duration[0] / 2) +
            ' min. Agree on the actual turn time and pressure with your guide. Allow time for the return, ascent and any stops.', values);
        const tags = el('div', '', values, 'dive-types');
        tags.setAttribute('role', 'group');
        tags.setAttribute('aria-label', 'Dive types');
        el('strong', 'Prepare for', tags);
        if (night)
          el('p', 'Night preview follows the meeting time. Confirm how much light you’ll have at entry and exit.', values, 'fine');
        const types = [['altitude', 'Altitude'], ['visibility', 'Limited Vis'],
          ['freshwater', 'Freshwater'], ['shore', 'Shore']];
        if (night) types.push(['night', 'Night']);
        for (const [term, text] of types) {
          const tag = el('button', text, tags);
          tag.dataset.term = term;
          tag.setAttribute('aria-haspopup', 'dialog');
        }
        const conflict = Outing.issue(e.profile);
        if (conflict) el('p', conflict + ' Ask your guide for a corrected link.', values, 'notice');
        // JB-112. Let guests choose their units before reading any limits.
        const toggle = $('display-units').cloneNode(true);
        toggle.id = 'guest-units';
        values.append(toggle);
        const feedback = el('span', '', values, 'unit-status');
        feedback.setAttribute('role', 'status');
        const grid = el('dl', '', values);
        grid.hidden = !!conflict || !Object.keys(e.profile).length;
        const timing = e.swim ? el('div', '', values, 'swim-card') : null;
        function redraw() {
          const labels = Outing.guestValues(e.profile, units, e.swim);
          grid.replaceChildren();
          if (timing) {
            timing.replaceChildren();
            el('h3', 'From South Shore and back', timing);
            el('p', 'Minutes and seconds from descent. Confirm the route and available depth with your guide.', timing);
            const list = el('ol', '', timing);
            list.setAttribute('role', 'list');
            // Older cached readers provide only plain timeline lines.
            if (typeof Itinerary === 'undefined' || typeof Itinerary.schedule !== 'function') {
              for (const line of Outing.timeline(e.swim, units)) el('li', line, list, 'swim-time');
            } else
              for (const { elapsed, stage, depth } of Itinerary.schedule(e.swim, units, undefined, {
                maximum: labels.depth, format: Outing.guestNumber,
              })) {
                const row = el('li', '', list, 'swim-time');
                el('strong', elapsed + ' · ', row);
                el('span', stage, row);
                if (depth) el('div', depth, row);
              }
          }
          for (const [key, [label]] of Object.entries(Outing.fields)) {
            el('dt', label, grid);
            const item = el('dd', labels[key] ?? 'To discuss', grid);
            if (['depth','start','turn','reserve'].includes(key) && labels[key]?.startsWith('≈'))
              el('span', ' (' + e.profile[key].join(' ') + ')', item, 'source-limit');
          }
          toggle.value = units;
          toggle.setAttribute('aria-checked', units === 'SI');
        }
        toggle.hidden = grid.hidden;
        updateValues = () => {
          units = $('display-units').value;
          if (!grid.hidden) redraw();
          feedback.textContent = '';
        };
        if (proof && !grid.hidden) {
          units = e.system;
          redraw();
        } else updateValues();
        toggle.onclick = () => {
          if (conflict) return;
          setUnits(units === 'US' ? 'SI' : 'US');
          feedback.textContent =
            units === 'SI' ? 'Depths in metres. Pressures in bar.' : 'Depths in feet. Pressures in psi.';
        };
      }
      const landmarks = chapter('South Shore', 'Get your bearings', site.landmarks);
      const chart = el('div', '', landmarks, 'atlas');
      if (shore) updateValues = () => { units = $('display-units').value; };
      repaint = globalThis.CoveAtlas?.tour(chart, goal, level(), 0, undefined, () => units === 'SI');
      if (goal === 'Shore orientation') {
        const end = chapter(
          'On foot',
          'Back to the lake pin',
          'Let’s pick our way back together. Which landmarks can you still see from the shore?',
        );
        logButton(end);
        return;
      }
      const team = chapter(
        'Buddy check',
        'Before we get wet',
        'We’ll pair up, check our gear, confirm who has the dive flag and practice signals. Anyone can call the dive.',
      );
      el('p', site.safety(units === 'SI'), team).id = 'flag-distance';
      link(team, site.rulesLabel, site.rules);
      link(team, 'Corps diving restrictions', 'https://www.law.cornell.edu/cfr/text/36/327.5');
      const after = chapter(
        'After the dive',
        'Back on shore',
        'We’ll count everyone in and warm up. Check the site before you log in MySSI' +
          (received && e.leader ? ' and add ' + Outing.buddyName(e) + ' as a buddy.' : '.'),
      );
      after.dataset.step = '3';
      el('p', 'New Zealand mudsnails live in Trinidad Lake. Clean, drain and dry your gear before using it elsewhere.', after);
      logButton(after);
    }
    return { display, refreshMap, refreshUnits };
  }

  return { when, dark, mount };
})();
