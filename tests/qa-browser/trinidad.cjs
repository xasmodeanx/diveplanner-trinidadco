// Trinidad 4 · staged, in-memory delivery only. Do not use a live host or personal data.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { join } = require('node:path');
const { readFileSync } = require('node:fs');
const { chromium } = require('playwright');
const { STAGE, CHROME_PATH } = process.env;
const base = 'https://lake.invalid/diveplanner-trinidadco/';
const files = JSON.parse(readFileSync(join(STAGE, '../manifest.json')));
const text = name => readFileSync(join(STAGE, name), 'utf8');
const O = require('../../src/outing.js');
const sample = require('../../src/itinerary.js').sample;
const invitation = O.encode({
  date: '2027-06-19', time: '08:00', host: '', message: '', meet: 'Practice shop',
  system: 'US', goal: 'Sunken tree', swim: sample,
  profile: {depth: ['30','ft'], duration: ['30','min'], oxygen: ['21','%']},
});

let browser;
before(async () => {
  browser = await chromium.launch({ executablePath: CHROME_PATH, args: ['--enable-unsafe-swiftshader'] });
  console.log('Chromium', browser.version());
});
after(async () => browser?.close());

async function visit(t, hash = '', intercept) {
  const context = await browser.newContext({
    viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true,
    reducedMotion: 'reduce', timezoneId: 'America/Denver',
  });
  await context.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {value: null});
    Object.defineProperty(navigator, 'onLine', {value: true});
  });
  const errors = [];
  const page = await context.newPage();
  page.setDefaultTimeout(20000);
  page.on('pageerror', err => errors.push(err.message));
  await context.route('**/*', async r => {
    const url = r.request().url();
    const file = new URL(url).pathname.slice(new URL(base).pathname.length) || 'index.html';
    if (!url.startsWith(base) || !Object.hasOwn(files, 'site/' + file) ||
        /invite=|Practice|PrivateMarker/.test(url + JSON.stringify(r.request().headers()))) {
      errors.push('Unexpected request');
      return r.abort();
    }
    if (intercept && await intercept(file, r)) return;
    return r.fulfill({path: join(STAGE, file)});
  });
  t.after(async () => {
    await context.close();
    assert.deepEqual(errors, []);
  });
  await page.goto(base + hash, {waitUntil:'domcontentloaded'});
  return page;
}
const shownMap = '#itinerary .atlas canvas:not([hidden])';
const rendered = p => p.locator(shownMap).evaluate(e => e.toDataURL());
// Chrome can round antialiased edges by one channel step on a redraw.
// Check every pixel, including alpha, without dumping PNGs in CI logs.
async function sameMap(p, expected) {
  const diff = await p.locator(shownMap).evaluate(async (canvas, url) => {
    const other = new Image();
    other.src = url;
    await other.decode();
    const { width, height } = canvas;
    if (other.width !== width || other.height !== height) throw Error('Atlas dimensions changed');
    const current = canvas.getContext('2d').getImageData(0, 0, width, height).data;
    const ctx = new OffscreenCanvas(width, height).getContext('2d');
    ctx.drawImage(other, 0, 0);
    const previous = ctx.getImageData(0, 0, width, height).data;
    let max = 0, count = 0;
    for (let i = 0; i < current.length; i++) {
      const d = Math.abs(current[i] - previous[i]);
      if (d) count++;
      max = Math.max(d, max);
    }
    return { max, count };
  }, expected);
  assert.ok(diff.max <= 1 && diff.count <= 64, JSON.stringify(diff));
}
const scan = (p, selector) => p.locator(selector).evaluate(canvas => {
  const {width, height} = canvas;
  const pixels = canvas.getContext('2d').getImageData(0, 0, width, height);
  return jsQR(pixels.data, width, height)?.data;
});
const pin = async (p, selector) => {
  const url = new URL(await p.getAttribute(selector, 'href'));
  assert.equal(url.origin, 'https://www.google.com');
  assert.equal(url.searchParams.get(selector === '#meet-pin' ? 'query' : 'destination'), '37.1362093,-104.5615334');
};

test('JB-064 JB-136 JB-190 a fresh recipient sees the same map, pin, units and proposal as Review', async t => {
  const editor = await visit(t);
  await editor.waitForSelector('body.ready #map canvas');
  assert.equal(await scan(editor, '#site-qr canvas'), 'site;1021618');
  await editor.click('#enter');
  await editor.waitForSelector('#book');
  assert.equal(await editor.locator('#route-key').count(), 0);
  await editor.click('#layers');
  await editor.locator('#pool').press('End');
  await editor.click('#close-options');
  assert.equal(await editor.inputValue('#pool'), '6190');
  assert.equal(await editor.getAttribute('#display-units', 'value'), 'US');
  await editor.click('#settings > summary');
  await editor.click('#pro');
  await editor.fill('#date','2027-09-01');
  await editor.fill('#time','08:00');
  await editor.fill('#meet','Practice shop');
  await editor.click('#step-next');
  await editor.click('#step-next');
  await editor.selectOption('#units', 'SI');
  const gear = key => editor.locator('[data-gear=' + key + ']').first();
  await editor.locator('#divers fieldset').first().getByPlaceholder('Me', {exact: true}).fill('PrivateMarker');
  await gear('kind').selectOption('Other');
  await gear('label').fill('PrivateTank');
  await gear('water').fill('12');
  await gear('unit').selectOption('bar');
  await gear('start').fill('210');
  await gear('basis').selectOption({label:'SAC · bar/min'});
  await gear('reference').selectOption('0.85');
  await gear('amount').fill('1.275');
  await editor.click('#step-next');
  assert.match(await editor.innerText('#gas-check'), /Confirm the route and available depth/);
  await editor.click('#step-next');
  await editor.waitForSelector('#proof');
  const card = async p => ({
    note: await p.innerText('#itinerary .atlas .fine'),
    flag: await p.innerText('#flag-distance'),
    proposal: await p.innerText('#itinerary dl'),
  });
  const proof = await card(editor);
  const proofMap = await rendered(editor);
  assert.match(await editor.getAttribute(shownMap, 'aria-label'), /Lake pin, Shore, Point.*Tree/);
  assert.match(proof.note, /1882\.91 m NGVD 29/);
  assert.match(proof.flag, /91\.44 metres/);
  await editor.click('#guest-units');
  assert.match((await card(editor)).note, /6177\.53 ft/);
  await editor.click('#guest-units');
  assert.deepEqual(await card(editor), proof);
  await sameMap(editor, proofMap);
  await editor.click('#send-proof');
  await editor.click('#copyLink');
  const url = new URL(await editor.inputValue('#url'));
  const received = O.decode(url.hash);
  assert.equal(received.system, 'SI');
  assert.equal(received.meet, 'Practice shop');
  assert.doesNotMatch(JSON.stringify(received), /PrivateMarker|PrivateTank|1\.275/);
  assert.equal(await editor.inputValue('#pool'), '6190');
  const guest = await visit(t, url.hash);
  await guest.waitForSelector('#arrival');
  await pin(guest, '#meet-pin');
  assert.match(await guest.innerText('#arrival'), /Meet the group.*Practice shop/is);
  await guest.click('#visit');
  await guest.waitForSelector(shownMap);
  await pin(guest, '#itinerary a[href*="37.1362093"]');
  assert.deepEqual(await card(guest), proof);
  await sameMap(guest, proofMap);
  assert.equal(await scan(guest, '#header-qr canvas'), 'site;1021618');
  await guest.click('#codes');
  assert.equal(await scan(guest, '#content canvas'), 'site;1021618');
  assert.match(await guest.innerText('#content'), /Invitation · Meet .*8:00 AM MT/);
  assert.doesNotMatch(await guest.innerText('body'), /PrivateMarker|PrivateTank|1\.275/);
});

test('JB-053 JB-060 a delayed basin never leaves a cached shoreline from a partial grid', async t => {
  const control = await visit(t, invitation);
  await control.click('#visit');
  await control.waitForSelector(shownMap);
  const expected = await rendered(control);
  const release = Promise.withResolvers();
  const held = Promise.withResolvers();
  const p = await visit(t, invitation, async file => {
    if (file === 'src/basin.js') {
      held.resolve();
      await release.promise;
    }
  });
  try {
    await held.promise;
    await p.click('#visit');
    assert.match(await p.innerText('#itinerary'), /Practice shop/);
    assert.equal(await p.locator(shownMap).count(), 0);
    await p.click('#guest-units');
  } finally {
    release.resolve();
  }
  await p.waitForSelector(shownMap);
  await sameMap(p, expected);
  assert.match(await p.innerText('#itinerary .atlas .fine'), /1882\.91 m/);
  assert.doesNotMatch(await p.innerText('.swim-card'), /Circle the tree|Follow the shelf/);
  assert.match(await p.innerText('.swim-card'), /Begin the bottom leg/);
});

for (const fault of ['absent','corrupt']) test('JB-017 JB-060 ' + fault + ' basin keeps the written plan', async t => {
  const p = await visit(t, invitation, async (file, r) => {
    if (file !== 'src/basin.js') return;
    if (fault === 'absent') await r.abort();
    else await r.fulfill({contentType:'application/javascript', body:"globalThis.TrinidadBasin = 'AA==';"});
    return true;
  });
  await p.click('#visit');
  await p.waitForFunction(() => document.getElementById('scene-status').textContent.includes('unavailable'));
  assert.equal(await p.locator(shownMap).count(), 0);
  assert.match(await p.innerText('#itinerary'), /Practice shop/);
  assert.match(await p.innerText('#itinerary .atlas'), /Map unavailable/);
  assert.match(await p.innerText('.swim-card'), /30:00 · Surface/);
  await p.click('#emergency-info');
  assert.equal(await p.getAttribute('.emergency-calls a:first-child','href'), 'tel:911');
});

// Only a timed invitation requires this otherwise optional reader.
for (const restored of [false, true]) test('JB-054 JB-055 timed invitation loses the schedule script, restored ' + restored, async t => {
  let attempts = 0;
  const p = await visit(t, invitation, async (file, r) => {
    if (file !== 'src/itinerary.js') return;
    if (++attempts === 2 && restored) return;
    await r.abort();
    return true;
  });
  if (restored) {
    await p.waitForSelector('#arrival');
    await p.click('#visit');
    assert.match(await p.innerText('#itinerary'), /Practice shop/);
    assert.match(await p.innerText('.swim-card'), /30:00 · Surface/);
  } else {
    await p.waitForSelector('#link-error');
    assert.match(await p.innerText('#link-error'), /viewing the example dive/);
    assert.ok(await p.isHidden('#arrival'));
    await p.click('#visit');
    assert.doesNotMatch(await p.innerText('#itinerary'), /Practice shop/);
    assert.match(await p.innerText('#itinerary'), /Confirm the date, time and a dry meeting spot/);
  }
  assert.equal(attempts, 2);
});

for (const restored of [false, true]) test('JB-054 JB-110 mixed timing reader, restored ' + restored, async t => {
  let attempts = 0;
  const p = await visit(t, invitation, async (file, r) => {
    if (file !== 'src/itinerary.js') return;
    if (++attempts === 2 && restored) return;
    const foreign = text(file).replace("'trinidad-co' : null", "'other-site' : null");
    assert.notEqual(foreign, text(file), 'the simulated reader must change the destination');
    const old = foreign.replace('Begin the bottom leg', 'Foreign goal');
    await r.fulfill({contentType:'application/javascript', body:old});
    return true;
  });
  if (restored) {
    await p.waitForSelector('#arrival');
    await p.click('#visit');
    assert.match(await p.innerText('.swim-card'), /Begin the bottom leg/);
  } else {
    await p.waitForSelector('#pending button');
    assert.match(await p.innerText('#pending'), /No invitation has opened/);
    assert.ok(await p.isHidden('#arrival'));
    assert.equal(new URL(p.url()).hash, invitation);
    await p.click('#enter');
    assert.ok(await p.isVisible('#static-guide'));
  }
  assert.equal(attempts, 2);
  assert.doesNotMatch(await p.innerText('body'), /Foreign goal/);
});

test('JB-144 JB-181 the moving shoreline changes both tours and spoken descriptions', async t => {
  const p = await visit(t);
  await p.setViewportSize({width: 320, height: 568});
  await p.click('#enter');
  await p.waitForSelector('body.ready #map canvas');
  await p.click('#layers');
  await p.click('#photo-level');
  await p.click('#close-options');
  await p.click('#book');
  await p.click('#stops [data-place=parking]');
  assert.match(await p.innerText('#directions'), /South Shore pin · Google Maps/);
  await pin(p, '#directions');
  assert.match(await p.innerText('#pin-access'), /Park only where signs allow/);
  assert.match(await p.innerText('#bubble-line'), /underwater in this view/);
  await p.click('#back');
  await p.click('#trip-open');
  for (let i = 0; i < 8; i++) {
    assert.ok(await p.locator('#trip-next').evaluate(b =>
      b.getBoundingClientRect().bottom <= b.closest('dialog').getBoundingClientRect().bottom));
    if (i === 0) assert.match(await p.innerText('#trip-line'), /underwater/);
    if (i === 2) assert.match(await p.innerText('#trip-line'), /covered the point/);
    await p.click('#trip-next');
  }
  await p.click('#fold');
  await p.click('#adventure-tab');
  for (let i = 0; i < 6; i++) await p.click('#advance');
  assert.match(await p.textContent('#visual-cue'), /lake covers the pin/);
  await p.click('#advance');
  assert.match(await p.innerText('#speech'), /high enough to cover it/);
  assert.doesNotMatch(await p.textContent('#visual-cue'), /wave/);
  await p.click('#exit-beat');
  await p.click('#layers');
  await p.click('#pool-reset');
  await p.click('#close-options');
  await p.click('#adventure-tab');
  assert.match(await p.innerText('#speech'), /See them waving/);
  await p.click('#exit-beat');
  await p.click('#book');
  await p.click('#stops [data-place=snag]');
  await p.click('#near-view');
  // The previous tree label can survive until the next scene paint.
  await p.waitForSelector('#angle-note');
  assert.equal(await p.innerText('#angle-note'), 'Above the tree · Model');
  await p.locator('#pins button', {hasText: 'The point'}).waitFor({state: 'visible'});
  assert.deepEqual(await p.locator('#pins button:visible').allInnerTexts(), ['The point']);
});

test('JB-144 JB-181 the pin can be underwater while the point remains visible', async t => {
  const p = await visit(t);
  await p.click('#enter');
  await p.waitForSelector('body.ready #map canvas');
  await p.click('#layers');
  await p.locator('#pool').evaluate(slider => {
    slider.value = '6178.00';
    slider.dispatchEvent(new Event('input', {bubbles: true}));
  });
  assert.equal(await p.inputValue('#pool'), '6178');
  await p.click('#close-options');
  await p.click('#book');
  await p.click('#stops [data-place=parking]');
  assert.match(await p.innerText('#bubble-line'), /underwater in this view/);
  await p.click('#back');
  await p.click('#trip-open');
  assert.match(await p.innerText('#trip-line'), /pin is underwater/);
  await p.click('#trip-next');
  await p.click('#trip-next');
  assert.match(await p.innerText('#trip-line'), /gravel point.*on our left/);
  await p.click('#trip-back');
  await p.click('#trip-back');
  assert.match(await p.innerText('#trip-line'), /pin is underwater/);
  await p.click('#trip-exit');
  await p.click('#fold');
  await p.click('#adventure-tab');
  for (let i = 0; i < 6; i++) await p.click('#advance');
  assert.match(await p.textContent('#visual-cue'), /lake covers the pin/);
  await p.click('#advance');
  assert.match(await p.innerText('#speech'), /See them waving/);
});
