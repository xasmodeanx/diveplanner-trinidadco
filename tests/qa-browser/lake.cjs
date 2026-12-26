// Whole-lake journeys against the staged files. No requests leave the fixture.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { join } = require('node:path');
const { readFileSync } = require('node:fs');
const { chromium } = require('playwright');
const { STAGE, CHROME_PATH, CAPTURES } = process.env;
const base = 'https://lake.invalid/diveplanner-trinidadco/';
const files = JSON.parse(readFileSync(join(STAGE, '../manifest.json')));
const O = require('../../src/outing.js');
const trip = {
  date: '2027-07-01', time: '03:30', meet: 'Practice shop', host: 'Guide', message: '',
  system: 'US', goal: 'Shale shelf', profile: { depth: ['40', 'ft'], duration: ['20', 'min'] },
};
const invitation = O.encode(trip);
const pick = site => '#lake-sites button[data-site="' + site + '"]';
const mark = site => '#lake-marks button[data-site="' + site + '"]';
const year = n => '#lake-years button[data-year="' + n + '"]';
const ready = n => '#lake-image img[src*="trinidad-' + n + '"]';
const pose = p => p.locator('#lake-image img').evaluate(el => el.style.transform);
const go = async (p, hash) => p.evaluate(value => { location.hash = value; }, hash);
const settled = p => p.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
const capture = (p, name) => CAPTURES && p.screenshot({ path: join(CAPTURES, name + '.png'), animations: 'disabled' });

let browser;
before(async () => {
  browser = await chromium.launch({ executablePath: CHROME_PATH, args: ['--enable-unsafe-swiftshader'] });
  console.log('Chromium', browser.version());
});
after(async () => browser?.close());

async function visit(t, { hash = '', width = 390, height = 844, intercept, flat } = {}) {
  const context = await browser.newContext({
    viewport: { width, height }, hasTouch: true, reducedMotion: 'reduce', timezoneId: 'America/Denver',
  });
  await context.addInitScript(() => Object.defineProperty(navigator, 'onLine', { value: true }));
  const p = await context.newPage(), errors = [], requests = [];
  p.setDefaultTimeout(30000);
  p.on('pageerror', e => errors.push(e.message));
  p.on('download', () => errors.push('Unexpected download'));
  await context.route('**/*', async route => {
    const req = route.request(), url = new URL(req.url());
    const file = url.pathname.slice(new URL(base).pathname.length) || 'index.html';
    if (req.method() !== 'GET' || !req.url().startsWith(base) || !Object.hasOwn(files, 'site/' + file)
        || /Practice|PrivateMarker|invite=/.test(req.url() + JSON.stringify(req.headers()))) {
      errors.push('Unexpected request');
      return route.abort();
    }
    requests.push(file);
    if (flat && file === 'vendor/three.min.js') return route.abort();
    if (intercept && await intercept(file, route)) return;
    return route.fulfill({ path: join(STAGE, file) });
  });
  t.after(async () => {
    await context.close();
    assert.deepEqual(errors, []);
  });
  await p.goto(base + hash, { waitUntil: 'domcontentloaded' });
  await p.waitForSelector('#enter:enabled');
  return { p, requests };
}

async function enter(p, direct = false) {
  if (direct) assert.match(await p.innerText('#load-label'), /Open whole lake/);
  await p.click('#enter');
  if (!direct) await p.click('#lake-button');
  await photos(p);
}

// Compare past shorelines from the guide. When relief or the graphics
// driver is missing, the same command opens the accessible photos directly.
async function photos(p) {
  await p.waitForSelector('#lake-view[open], #viewer.lake-wide');
  if (!await p.isVisible('#lake-view')) {
    if (!await p.isVisible('#levels')) await p.click('#book');
    await p.click('#levels');
    await p.click('#past-shores');
    await p.waitForSelector('#lake-view[open]');
  }
}

const missingExtent = async (file, route) => {
  if (file !== 'src/extent.js') return false;
  await route.abort();
  return true;
};

async function showing(p, n) {
  await p.waitForSelector(ready(n), { state: 'attached' });
  assert.equal(await p.getAttribute(year(n), 'aria-pressed'), 'true');
  assert.match(await p.innerText('#lake-date'), new RegExp(String(n)));
  assert.equal(await p.getAttribute('#lake-areas [aria-current]', 'data-year'), String(n));
  assert.equal(await p.locator('#lake-image img').count(), 1);
  await settled(p);
}

test('JB-206 JB-159 Explore opens the entire lake and returns to the same local level and draft', async t => {
  const { p, requests } = await visit(t, { width: 1440, height: 900 });
  await p.click('#enter');
  await p.waitForSelector('body.ready #book');
  assert.equal(await p.locator('#route-key').count(), 0);
  assert.equal(await p.getAttribute('#book', 'aria-expanded'), 'false');
  assert.equal(await p.locator('#pins .active').count(), 0);
  assert.ok(!requests.some(path => /relief|trinidad-20(13|23)/.test(path)), 'only the 3D terrain needs imagery at startup');
  await p.click('#settings > summary');
  await p.click('#pro');
  await p.fill('#meet', 'PrivateMarker');
  await p.click('#open-world');
  await p.click('#layers');
  await p.locator('#pool').press('End');
  await p.click('#close-options');
  const local = await p.innerText('#pool-badge');
  await p.click('#lake-button');
  await p.waitForSelector('#viewer.lake-wide');
  assert.equal(await p.locator('#map canvas').count(), 1);
  assert.ok(await p.isHidden('#lake-view'));
  await p.waitForFunction(() => Array.from(document.querySelectorAll('[data-lake]'))
    .filter(el => getComputedStyle(el).visibility === 'visible').length === 7);
  await capture(p, 'desktop-whole');
  await p.click('[data-lake=dam]');
  await p.waitForFunction(() => document.getElementById('map-place').textContent === 'Dam · Estimated contours');
  await p.mouse.move(690, 420);
  await p.keyboard.down('Shift');
  await p.mouse.down();
  await p.mouse.move(800, 395, { steps: 5 });
  await p.mouse.up();
  await p.keyboard.up('Shift');
  await p.waitForFunction(() => document.getElementById('map-place').textContent === 'Trinidad Lake · Estimated contours');
  assert.equal(await p.getAttribute('[data-region=dam]', 'aria-pressed'), 'false');
  assert.doesNotMatch(await p.innerText('#gauge'), /Dam/);
  await photos(p);
  await showing(p, 2023);
  assert.ok(!requests.some(path => path.includes('relief')));
  assert.equal(requests.filter(path => path.endsWith('.webp') && path.includes('trinidad-20')).length, 2);
  assert.equal(await p.locator('#lake-marks button:visible').count(), 7);
  assert.match(await p.innerText('.lake-limit'), /No surveyed depths/);
  const opening = await pose(p);
  await capture(p, 'desktop');
  for (const [id, title] of [['north','Carpios Ridge'], ['dam','Trinidad Dam'], ['west','Purgatoire River'],
    ['levsa','Levsa Cove'], ['carpios','Carpios Cove'], ['ramp','boat ramp'], ['south','dive pin']]) {
    await p.click(pick(id));
    await settled(p);
    assert.match(await p.innerText('#lake-place h3'), new RegExp(title, 'i'));
    assert.equal(await p.getAttribute(pick(id), 'aria-pressed'), 'true');
    assert.ok(await p.isVisible(mark(id)), id);
    assert.notEqual(await pose(p), opening);
    const map = await p.locator('#lake-window').boundingBox();
    const tag = await p.locator(mark(id)).boundingBox();
    assert.ok(Math.abs(map.x + map.width / 2 - tag.x - tag.width / 2) < 3);
    if (id === 'dam') assert.match(await p.innerText('#lake-place'), /restricted/);
    if (id === 'ramp') assert.match(await p.innerText('#lake-place'), /Keep dives away/);
    if (id === 'south') assert.match(await p.innerText('#lake-place'), /Water can cover.*Check your plan for the meeting place/);
  }
  const focused = await pose(p);
  for (const [n, elevation, acres] of [[2013, '≈6,164.29 ft', 426], [2019, '6,182.87 ft', 694], [2023, '6,179.62 ft', 670]]) {
    await p.click(year(n));
    await showing(p, n);
    assert.equal(await pose(p), focused);
    assert.ok((await p.innerText('#lake-date')).includes(elevation));
    assert.equal(await p.innerText('#lake-areas [aria-current] span'), acres + ' acres');
  }
  await p.click('#lake-fit');
  await settled(p);
  assert.equal(await pose(p), opening);
  await p.keyboard.press('Escape');
  await p.waitForSelector('#lake-view', { state: 'hidden' });
  await p.waitForSelector('#past-shores:focus');
  await p.click('#modal #close');
  await p.click('#fold');
  await p.click('#lake-button');
  await p.waitForSelector('#viewer:not(.lake-wide) #measure');
  assert.equal(await p.innerText('#pool-badge'), local);
  assert.equal(await p.inputValue('#pool'), '6190');
  assert.equal(await p.inputValue('#meet'), 'PrivateMarker');
  assert.equal(await p.locator('#lake-image > *').count(), 0);
});

test('JB-207 the phone lake link uses the Explore camera, guide and compass, including after rotation', async t => {
  const { p } = await visit(t, { hash: '#lake', width: 390, height: 844 });
  await p.waitForSelector('body.ready #map canvas', { state: 'attached' });
  await p.click('#enter');
  await p.waitForSelector('#viewer.lake-wide');
  const map = await p.locator('#map canvas').first().elementHandle();
  const regions = [
    ['north', 'North shore'], ['dam', 'Dam'], ['west', 'West end'],
    ['levsa', 'Levsa Cove'], ['carpios', 'Carpios Cove'], ['ramp', 'Boat ramp'],
  ];
  const marker = id => '[data-lake="' + id + '"]';
  const where = id => '#lake-stops [data-region="' + id + '"]';
  const label = async name => p.waitForFunction(s => document.getElementById('gauge').innerText.includes(s), name);
  await label('Estimated contours');
  assert.equal(await p.innerText('#lake-button'), 'To South Shore');
  assert.doesNotMatch(await p.innerText('#gauge'), /fictional|Simulated water/);
  await capture(p, 'lake-all');
  for (const [id] of [...regions, ['south']]) await p.waitForSelector(marker(id));
  assert.ok(await p.isHidden('#lake-view'));
  assert.ok(await p.isHidden('#dive') && await p.isHidden('#measure'));
  await p.tap(marker('dam'));
  await label('Dam');
  await capture(p, 'lake-dam');
  for (const [id, name] of regions) {
    await p.tap('#book');
    assert.equal(await p.innerText('#guide-heading'), 'Lake guide');
    assert.equal(await p.locator('#lake-stops button').count(), regions.length);
    await p.locator(where(id)).press('Enter');
    await label(name);
    assert.equal(await p.textContent('#map-place'), name + ' · Estimated contours');
    assert.equal(await p.getAttribute(where(id), 'aria-pressed'), 'true');
    assert.equal(await p.getAttribute('#book', 'aria-expanded'), 'false');
    assert.ok(await map.evaluate(el => el.isConnected));
    if (['north', 'west'].includes(id)) await capture(p, 'lake-' + id);
  }
  await p.setViewportSize({ width: 844, height: 390 });
  await p.tap('#north');
  await label('View N · Trinidad Lake');
  await capture(p, 'lake-landscape');
  await p.setViewportSize({ width: 320, height: 568 });
  await p.tap('#book');
  await p.tap('#lake-entry');
  await p.waitForSelector('#viewer:not(.lake-wide) #measure');
  assert.ok(await p.isVisible('#dive'));
  assert.equal(await p.innerText('#lake-button'), 'Whole lake');
  assert.equal(await p.textContent('#map-place'), 'South Shore');
  await label('Tree, garden & shelf are fictional');
  assert.match(await p.innerText('#gauge'), /Simulated water/);
  await capture(p, 'shore-small');
  await p.tap('#book');
  await p.tap('#lake-entry');
  await label('Estimated contours');
  await capture(p, 'lake-small');
  await p.tap('#lake-button');
  await p.waitForSelector('#viewer:not(.lake-wide) #measure');
  assert.ok(await map.evaluate(el => el.isConnected));
  assert.equal(await p.locator('a[download]').count(), 0);
});

test('JB-206 JB-059 a small phone can reach every place, hide labels and use touch and keys', async t => {
  const { p } = await visit(t, { hash: '#lake', width: 320, height: 568, flat: true });
  await enter(p, true);
  await showing(p, 2023);
  const start = await pose(p);
  assert.equal((await p.innerText('#lake-shore')).trim(), 'South Shore');
  assert.equal(await p.innerText(pick('south')), 'South Shore');
  for (const [width, height] of [[320,568], [390,844], [667,375], [768,1024], [1280,720]]) {
    await p.setViewportSize({ width, height });
    await settled(p);
    const result = await p.evaluate(() => {
      const box = selector => document.querySelector(selector).getBoundingClientRect();
      const inScreen = r => r.left >= 0 && r.right <= innerWidth + 1 && r.top >= 0 && r.bottom <= innerHeight + 1;
      const labels = [...document.querySelectorAll('#lake-marks button')].filter(node => getComputedStyle(node).visibility !== 'hidden');
      const hits = labels.every(node => {
        const r = node.getBoundingClientRect();
        return document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest('button') === node;
      });
      return {
        hits, header: inScreen(box('#lake-shore')) && inScreen(box('#lake-close')),
        dates: inScreen(box('#lake-date')) && inScreen(box('.lake-limit')),
        places: labels.map(el => el.dataset.site),
        overflow: document.getElementById('lake-view').scrollWidth - innerWidth,
      };
    });
    assert.ok(result.header && result.hits && result.dates && result.overflow <= 1, JSON.stringify(result));
    for (const id of ['west','north','dam','south']) assert.ok(result.places.includes(id), [width, id]);
    await capture(p, 'fit-' + width);
  }
  await p.setViewportSize({ width: 320, height: 568 });
  await settled(p);
  await p.tap('#lake-labels');
  assert.ok(await p.isHidden('#lake-marks'));
  await p.tap('#lake-window', { position: {x: 181, y: 112} });
  await settled(p);
  assert.notEqual(await pose(p), start);
  await p.tap('#lake-labels');
  await p.focus('#lake-window');
  await p.keyboard.press('Home');
  await settled(p);
  assert.equal(await pose(p), start);
  for (const key of ['+', 'ArrowRight', 'ArrowUp', '-']) {
    const before = await pose(p);
    await p.keyboard.press(key);
    await settled(p);
    assert.notEqual(await pose(p), before, key);
  }
  for (const id of ['north', 'west', 'carpios', 'levsa', 'ramp', 'dam', 'south']) {
    await p.tap(pick(id));
    await settled(p);
    assert.ok(await p.isVisible(mark(id)), id);
    assert.equal(await p.getAttribute(pick(id), 'aria-pressed'), 'true');
    const warning = await p.locator('#lake-place p').boundingBox();
    assert.ok(warning.y + 39 <= 568, 'the first two lines are visible at ' + id);
  }
  await p.click('#lake-tilt');
  await p.waitForSelector('#lake-land-note:not([hidden])');
  assert.ok(await p.isVisible(ready(2023)));
  await p.click('#lake-close');
  await p.waitForSelector('#lake-entry');
  await p.click('#lake-entry');
  await showing(p, 2023);
  assert.equal(await pose(p), start);
  await p.click('#lake-shore');
  await p.waitForSelector('#lake-entry:focus');
});

test('JB-206 the tilted view follows the chosen spot, heading and date, then survives graphics loss', async t => {
  const { p } = await visit(t, { hash: '#lake' });
  await enter(p, true);
  await showing(p, 2023);
  await p.click(pick('dam'));
  await settled(p);
  const dam = await pose(p);
  await p.click('#lake-tilt');
  await p.waitForSelector('#lake-image canvas:visible');
  await p.waitForSelector('#lake-relief-note:visible');
  await p.click('#lake-left');
  await settled(p);
  const angle = () => p.locator('#lake-north svg').evaluate(el => el.style.transform);
  const changed = await angle();
  await p.click(year(2013));
  await showing(p, 2013);
  assert.equal(await angle(), changed);
  await capture(p, 'turned');
  await p.click('#lake-north');
  await settled(p);
  assert.notEqual(await angle(), changed);
  await p.locator('#lake-image canvas').evaluate(el => {
    const gl = el.getContext('webgl2') || el.getContext('webgl');
    gl.getExtension('WEBGL_lose_context').loseContext();
  });
  await p.waitForSelector('#lake-land-note:visible');
  await p.waitForSelector(ready(2013));
  assert.ok(await p.isHidden('#lake-relief-note'));
  assert.equal(await pose(p), dam);
  assert.equal(await p.getAttribute('#lake-tilt', 'aria-pressed'), 'false');
  await p.click('#lake-tilt');
  await p.waitForSelector('#lake-image canvas:visible');
  await p.click('#lake-fit');
  await p.waitForSelector(ready(2013));
  assert.ok(await p.isHidden('#lake-relief-note'));
  assert.ok(await p.isHidden('#lake-rotate'));
  await p.click(year(2023));
  await showing(p, 2023);
  await p.click('#lake-tilt');
  await p.waitForSelector('#lake-image canvas:visible');
  await p.click('#lake-tilt');
  await p.waitForSelector(ready(2023));
});

for (const late of ['success', 'failure']) {
  test('JB-206 a late aerial ' + late + ' never replaces the newer photo, heading or location', async t => {
    let held;
    const { p } = await visit(t, {
      flat: true, hash: '#lake', intercept(file, route) {
        if (!file.includes('2013.webp')) return;
        held = route;
        return true;
      },
    });
    await enter(p, true);
    await showing(p, 2023);
    await p.evaluate(() => {
      const decode = HTMLImageElement.prototype.decode;
      HTMLImageElement.prototype.decode = function () {
        const done = decode.call(this);
        if (this.src.includes('2013.webp')) done.then(
          () => { window.lateResult = 'success'; }, () => { window.lateResult = 'failure'; });
        return done;
      };
    });
    const waiting = p.waitForRequest(/trinidad-2013\.webp/);
    await p.click(year(2013));
    await waiting;
    await p.click(year(2019));
    await showing(p, 2019);
    await p.click(pick('north'));
    await settled(p);
    const north = await pose(p);
    if (late === 'success') await held.fulfill({ path: join(STAGE, 'assets/trinidad-2013.webp') });
    else await held.abort();
    await p.waitForFunction(result => window.lateResult === result, late);
    await showing(p, 2019);
    assert.equal(await pose(p), north);
    assert.ok(await p.isHidden('#lake-notice'));
    assert.match(await p.innerText('#lake-place'), /Carpios Ridge/);
  });
}

test('JB-206 missing files keep the descriptions and allow in-place recovery', async t => {
  let script = false, photo = false, grid = false;
  const { p } = await visit(t, { hash: '#lake', intercept: async (file, route) => {
    if ((!script && file === 'src/reservoir.js') || (!photo && file.endsWith('2023.webp'))) {
      await route.abort();
      return true;
    }
    if (!grid && file === 'src/relief.js') {
      await route.fulfill({ contentType: 'text/javascript', body: 'globalThis.TrinidadRelief = "partial";' });
      return true;
    }
  } });
  await enter(p, true);
  await p.waitForSelector('#lake-retry:visible');
  assert.match(await p.innerText('#lake-place'), /Purgatoire/);
  script = true;
  await p.click('#lake-retry');
  await p.waitForSelector(pick('ramp'));
  await p.waitForSelector('#lake-retry:visible');
  await p.click(pick('ramp'));
  assert.match(await p.innerText('#lake-place'), /launch/);
  assert.ok(await p.isHidden('#lake-tools'));
  for (const [width, height] of [[320,568], [667,375]]) {
    await p.setViewportSize({ width, height });
    for (const site of ['south','dam','ramp']) {
      await p.tap(pick(site));
      const warning = await p.locator('#lake-place p').boundingBox();
      assert.ok(warning.y + 40 <= height, site + ' visible even without the photo');
      await capture(p, 'no-photo-' + site + '-' + width);
    }
  }
  photo = true;
  await p.click('#lake-retry');
  await showing(p, 2023);
  assert.equal(await p.getAttribute(pick('ramp'), 'aria-pressed'), 'true');
  await p.click('#lake-tilt');
  await p.waitForFunction(() => document.getElementById('lake-land-note').textContent.includes('retry'));
  assert.ok(await p.isVisible(ready(2023)));
  assert.ok(await p.isHidden('#lake-rotate'));
  grid = true;
  await p.click('#lake-tilt');
  await p.waitForSelector('#lake-image canvas:visible');
  assert.ok(await p.isHidden('#lake-land-note'));
});

test('JB-055 JB-188 JB-191 JB-206 new invitations, damaged links and Adventure take priority over an open photo', async t => {
  let held;
  const { p } = await visit(t, { hash: '#lake', intercept(file, route) {
    if (held || !file.includes('2023.webp')) return;
    held = route;
    return true;
  } });
  const waiting = p.waitForRequest(/trinidad-2023\.webp/);
  await enter(p, true);
  await waiting;
  await go(p, invitation);
  await p.waitForSelector('#itinerary:visible');
  await held.fulfill({ path: join(STAGE, 'assets/trinidad-2023.webp') });
  await settled(p);
  assert.ok(await p.isHidden('#lake-view'));
  assert.equal(await p.locator('#lake-image img').count(), 0);
  const guide = await p.innerText('#itinerary');
  assert.match(guide, /Practice shop/);
  assert.match(guide, /Shale shelf \(illustrated\)/);
  assert.match(guide, /Night preview follows the meeting time/);
  assert.doesNotMatch(guide, /Our night at the lake/);
  assert.match(await p.innerText('#edition-text'), /Practice shop/);
  await p.click('#modal #close');
  await p.click('#open-world');
  await p.click('#lake-button');
  await photos(p);
  await showing(p, 2023);
  await go(p, '#invite=bad');
  await p.waitForSelector('#status:visible');
  assert.match(await p.innerText('#status'), /example dive/i);
  assert.ok(await p.isHidden('#lake-view'));
  assert.doesNotMatch(await p.innerText('#itinerary'), /Practice shop/);
  await go(p, '#lake');
  await photos(p);
  await showing(p, 2023);
  await go(p, '#adventure');
  await p.waitForSelector('#cinema[open]');
  assert.ok(await p.isHidden('#lake-view'));
});

test('JB-206 metric units, the area key and focus stay local to a single visit', async t => {
  const { p } = await visit(t, { hash: invitation });
  assert.match(await p.innerText('#arrival'), /Practice shop/);
  assert.match(await p.innerText('#meet-pin'), /Dive site.*South Shore pin/);
  await p.click('#enter');
  await p.click('#settings > summary');
  await p.click('#display-units');
  await p.keyboard.press('Escape');
  await p.click('#lake-button');
  await photos(p);
  await showing(p, 2023);
  assert.match(await p.innerText('#lake-date'), /1,883\.55 m/);
  assert.match(await p.innerText('#lake-areas [aria-current]'), /271 ha/);
  assert.match(await p.innerText('#lake-scale'), / m$/);
  await p.click('#lake-info > summary');
  await p.locator('#lake-info p').last().scrollIntoViewIfNeeded();
  const caption = await p.locator('#lake-date').boundingBox();
  assert.ok(caption.y > 0 && caption.y + caption.height <= 844);
  await p.click('#lake-close');
  await p.waitForSelector('#past-shores:focus');
  await p.click('#modal #close');
  await p.click('#fold');
  await p.click('[data-tab=dossier]');
  assert.match(await p.innerText('#itinerary'), /Practice shop/);
  assert.match(await p.innerText('#itinerary dl'), /12 m/);
});

test('JB-206 lost local graphics and no 32-bit indices leave a working aerial and a visible return', async t => {
  const { p } = await visit(t, { intercept: missingExtent });
  await enter(p);
  await showing(p, 2023);
  await p.locator('#map canvas').first().evaluate(el => {
    const gl = el.getContext('webgl2') || el.getContext('webgl');
    gl.getExtension('WEBGL_lose_context').loseContext();
  });
  await p.waitForSelector('body:not(.ready)');
  assert.ok(await p.isVisible(ready(2023)));
  await p.keyboard.press('Escape');
  await p.waitForSelector('#lake-entry:focus');
  await p.click('#lake-entry');
  await showing(p, 2023);
  // No global scene test double. Force only the next renderer down the
  // WebGL 1 path on a driver which lacks 32-bit element indices.
  await p.evaluate(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    const extension = WebGLRenderingContext.prototype.getExtension;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type === 'webgl2' ? null : original.call(this, type, ...args);
    };
    WebGLRenderingContext.prototype.getExtension = function (name) {
      if (name === 'OES_element_index_uint') {
        window.checkedIndex = true;
        return null;
      }
      return extension.call(this, name);
    };
  });
  await p.click('#lake-tilt');
  await p.waitForFunction(() => window.checkedIndex && document.getElementById('lake-land-note').textContent.includes('retry'));
  assert.equal(await p.getAttribute('#lake-tilt', 'aria-pressed'), 'false');
  assert.ok(await p.isVisible(ready(2023)));
  assert.equal(await p.locator('#lake-image canvas').count(), 0);
  await p.click(pick('west'));
  await settled(p);
  assert.ok(await p.isVisible(mark('west')));
  await p.click('#lake-shore');
  await p.waitForSelector('#lake-entry:focus');
});

test('JB-206 delayed 3D startup cannot destroy a map opened from the written guide', async t => {
  let held;
  const { p } = await visit(t, { intercept(file, route) {
    if (file !== 'vendor/three.min.js') return;
    held = route;
    return true;
  } });
  await p.click('#enter');
  await p.click('#lake-entry');
  await showing(p, 2023);
  await p.click(pick('north'));
  await settled(p);
  const north = await pose(p);
  await held.fulfill({ path: join(STAGE, 'vendor/three.min.js') });
  await p.waitForSelector('body.ready #map canvas', { state: 'attached' });
  await settled(p);
  assert.ok(await p.isVisible(ready(2023)));
  assert.equal(await pose(p), north);
  assert.match(await p.innerText('#lake-place'), /Carpios Ridge/);
  await p.click('#lake-close');
  await p.waitForSelector('#lake-entry:focus');
  assert.equal(await p.getAttribute('#book', 'aria-expanded'), 'true');
});

test('JB-206 real drags, two-finger pinch, cancellation and a failed switch retain a usable photo', async t => {
  const { p } = await visit(t, { hash: '#lake', flat: true, intercept: async (file, route) => {
    if (!file.endsWith('2019.webp')) return;
    await route.abort();
    return true;
  } });
  await enter(p, true);
  await showing(p, 2023);
  await p.click('#lake-labels');
  const start = await pose(p);
  const { x, y, width, height } = await p.locator('#lake-window').boundingBox();
  const u = x + width / 2, v = y + height / 2;
  await p.mouse.move(u, v);
  await p.mouse.down();
  await p.mouse.move(u + 45, v - 53, { steps: 5 });
  await p.mouse.up();
  await settled(p);
  const moved = await pose(p);
  assert.notEqual(moved, start);
  const chrome = await p.context().newCDPSession(p);
  const touches = (type, offsets) => chrome.send('Input.dispatchTouchEvent', {
    type, touchPoints: offsets.map((dx, id) => ({ x: u + dx, y: v, id })),
  });
  await touches('touchStart', [-35, 35]);
  await touches('touchMove', [-75, 75]);
  await touches('touchCancel', []);
  await settled(p);
  const zoomed = await pose(p);
  const scale = value => Number(value.match(/scale\(([.\d]+)\)/)[1]);
  assert.ok(scale(zoomed) > 1.9 * scale(moved));
  await p.click(year(2019));
  await p.waitForSelector('#lake-retry:visible');
  await showing(p, 2023);
  assert.equal(await pose(p), zoomed);
  assert.match(await p.innerText('#lake-message'), /Still showing 2023/);
  await p.click(year(2013));
  await showing(p, 2013);
  assert.equal(await pose(p), zoomed);
  assert.ok(await p.isHidden('#lake-marks'));
  await p.click('#lake-fit');
  await settled(p);
  assert.equal(await pose(p), start);
});

test('JB-188 a controller and reader without goal labels can use the current guide', async t => {
  const { p } = await visit(t, { hash: invitation, flat: true, intercept: async (file, route) => {
    if (!['src/app.js','src/outing.js'].includes(file)) return;
    const current = readFileSync(join(STAGE, file), 'utf8');
    const previous = file === 'src/outing.js'
      ? current.replace(/\n\s*goalLabel,/, '')
      : current.replace(" || typeof Outing.goalLabel !== 'function'", '')
          .replace('Outing.goalLabel(next.goal)', 'next.goal')
          .replace('Outing.goalLabel(briefing.goal)', 'briefing.goal');
    assert.notEqual(previous, current);
    await route.fulfill({ contentType: 'text/javascript', body: previous });
    return true;
  } });
  await p.waitForSelector('#arrival');
  await p.click('#visit');
  await p.waitForSelector('#itinerary:visible');
  assert.match(await p.innerText('#itinerary'), /Practice shop/);
  assert.match(await p.innerText('#itinerary'), /shelf is part of the illustration/);
});

test('JB-207 a wide-map hold cannot start a local ruler and zooming away keeps completed legs', async t => {
  const { p } = await visit(t, { width: 1280, height: 800 });
  await p.click('#enter');
  await p.waitForSelector('body.ready #measure');
  const canvas = p.locator('#map canvas').first();
  const hold = { pointerId: 12, pointerType:'touch', isPrimary:true, button:0, clientX:630, clientY:360 };
  await p.tap('#measure');
  await p.mouse.click(610, 370);
  await p.mouse.click(650, 430);
  await p.waitForSelector('.saved-leg', { state: 'attached' });
  for (let i = 0; i < 12 && !await p.isVisible('#lake-button'); i++) {
    await p.click('#farther');
    await settled(p);
  }
  await p.waitForSelector('#viewer.lake-wide #book');
  assert.equal(await p.getAttribute('#measure','aria-pressed'), 'false');
  await canvas.dispatchEvent('pointerdown', hold);
  await p.waitForTimeout(720);
  await canvas.dispatchEvent('pointerup', hold);
  await canvas.dispatchEvent('contextmenu', { clientX: 620, clientY: 355 });
  assert.ok(await p.isHidden('#modal'));
  assert.equal(await p.getAttribute('#measure','aria-pressed'), 'false');
  await p.tap('#lake-button');
  await p.waitForSelector('#viewer:not(.lake-wide) #measure');
  await p.click('#measure');
  await p.click('#spans');
  assert.match(await p.innerText('#content'), /Leg 1/);
  assert.equal(await p.locator('.saved-leg').count(), 1);
});
