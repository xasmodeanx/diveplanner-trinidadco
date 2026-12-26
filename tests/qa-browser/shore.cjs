// Local, packaged surface and underwater checks. Use a new CAPTURES directory
// outside the checkout. Only the in-memory beta origin can answer a request.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { join, resolve, sep } = require('node:path');
const { readFileSync, realpathSync } = require('node:fs');
const { chromium } = require('playwright');
const { encode } = require('../../src/outing.js');
const { STAGE, CAPTURES, CHROME_PATH } = process.env;
const base = 'https://lake.invalid/diveplanner-beta/';
const manifest = JSON.parse(readFileSync(join(STAGE, '../manifest.json')));
assert.ok(!(realpathSync(CAPTURES) + sep).startsWith(resolve(__dirname, '../..') + sep));

// Hold only the changed graphics dependency. All other requests, including
// lazy-loaded files, use the exact candidate in both success and fault cases.
async function open(t, { width = 320, height = 568, link = '', delay = false } = {}) {
  // A lost context or delayed import must not carry graphics state or a
  // busy software renderer into the next independent visit.
  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    args: ['--enable-unsafe-swiftshader'],
  });
  console.log('Chromium', browser.version());
  const context = await browser.newContext({
    viewport: { width, height },
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'reduce',
  });
  const errors = [];
  const held = Promise.withResolvers(),
    started = Promise.withResolvers();
  const page = await context.newPage();
  t.after(async () => {
    held.resolve(false);
    try {
      await context.close();
    } finally {
      await browser.close();
    }
    assert.deepEqual(errors, []);
  });
  page.setDefaultTimeout(60000);
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (/shader error|INVALID_OPERATION|WebGLProgram|GL_INVALID|not a property/i.test(m.text()))
      errors.push(m.text().slice(0, 180));
  });
  await context.route('**/*', async (route) => {
    const url = route.request().url();
    const file = new URL(url).pathname.slice(new URL(base).pathname.length) || 'index.html';
    if (!url.startsWith(base) || !Object.hasOwn(manifest, 'site/' + file)) {
      errors.push('Off-package request');
      return route.abort();
    }
    if (file === 'src/ledges.js') {
      started.resolve(url);
      if (delay && !(await held.promise)) return route.abort();
    }
    return route.fulfill({ path: join(STAGE, file) });
  });
  await page.goto(base + link, { waitUntil: 'domcontentloaded' });
  assert.equal(
    await Promise.race([
      started.promise,
      page
        .waitForSelector('#scene-status:has-text("unavailable")')
        .then(() => 'missing')
        .catch(() => 'timeout'),
    ]),
    base + 'src/ledges.js?v=Trinidad4',
  );
  if (!delay) {
    await page.waitForSelector('body.ready #map canvas');
    await page.waitForSelector('#enter:enabled');
  }
  return { page, release: held.resolve };
}

// JB-L6. Isolate the contribution of the gravel in the actual map camera.
// Compare two renders of one still scene, then restore the public material.
async function gravel(page) {
  const pixels = await page.evaluate(() => {
    const { renderer, scene, camera } = window.mapFrame;
    const mat = scene.getObjectByName('South Shore road').material;
    const original = mat.map;
    const gl = renderer.getContext();
    function sample() {
      renderer.render(scene, camera);
      const w = gl.drawingBufferWidth,
        h = gl.drawingBufferHeight;
      const data = new Uint8Array(4 * w * h);
      gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, data);
      return data;
    }
    try {
      const a = sample();
      mat.map = null;
      mat.needsUpdate = true;
      const b = sample();
      let changed = 0;
      for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) > 4) changed++;
      return changed;
    } finally {
      mat.map = original;
      mat.needsUpdate = true;
      renderer.render(scene, camera);
    }
  });
  assert.ok(pixels > 500, 'Gravel texture contributed to ' + pixels + ' pixels');
}

async function photo(page, name) {
  await page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))),
  );
  assert.ok(await page.locator('body.ready #map canvas').isVisible());
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  return page.screenshot({ path: join(CAPTURES, name + '.png') });
}

// The view from over the tree must show open sky, the warm, pale shore
// and water in that order on narrow and rotated phones. Check the actual
// screenshot, away from the compass, labels and modal controls.
async function horizon(page, png) {
  const result = await page.evaluate(async (bytes) => {
    const image = await createImageBitmap(new Blob([Uint8Array.from(atob(bytes), (ch) => ch.charCodeAt(0))]));
    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    const g = canvas.getContext('2d');
    g.drawImage(image, 0, 0);
    const rect = document.querySelector('#map canvas').getBoundingClientRect();
    const data = g.getImageData(rect.left, rect.top, rect.width, rect.height);
    const { width, height } = data;
    const band = (start, end, warm) => {
      let rows = 0;
      for (let y = Math.round(start * height); y <= Math.round(end * height); y++) {
        let count = 0;
        for (let x = Math.floor(width * .29); x < width * .71; x++) {
          const i = 4 * (x + width * y);
          if ((data.data[i] - data.data[i + 2]) * (warm ? 1 : -1) > 20) count++;
        }
        if (count > width * .22) rows++;
      }
      return rows;
    };
    return [band(.30, .43, false), band(.43, .56, true), band(.58, .70, false)];
  }, png.toString('base64'));
  assert.ok(result.every(count => count >= 3), 'Sky, shore, water rows: ' + result.join(', '));
}

const place = (id) => '#stops [data-place=' + id + ']';
async function qualification(page) {
  const text = await page.innerText('#finds');
  assert.match(text, /Look south/i);
  assert.match(text, /strip of gravel/i);
  assert.match(text, /point is on your left/i);
  assert.match(text, /water can cover it/i);
}
async function compare(page, option = '#photo-level') {
  await page.click('#layers');
  await page.click(option);
  await page.click('#close-options');
}
async function mapLayer(page, id) {
  await page.click('#layers');
  await page.click('#map-tab');
  await page.click('#layer-' + id);
  await page.click('#close-options');
}
async function angle(page, id) {
  await page.click('#book');
  await page.click(place(id));
  if (id === 'snag') {
    await qualification(page);
    const button = page.getByRole('button', { name: 'Look ashore from the surface' });
    assert.equal(await button.getAttribute('aria-describedby'), 'shore-view-note');
    assert.equal(await page.locator('#shore-view-note').count(), 1);
    await button.focus();
    await photo(page, 'entry-' + page.viewportSize().width + '-' + (await page.inputValue('#pool')));
    await button.press('Enter');
  } else await page.tap('#near-view');
  await page.waitForSelector('#angle-note');
  assert.ok(await page.isVisible('#book:focus'));
}
async function back(page, id) {
  await page.click('#book');
  await page.click('#near-view');
  assert.ok(await page.isHidden('#angle-note'));
  await page.click('#back');
  assert.ok(await page.isVisible(place(id) + ':focus'));
  if (id === 'snag') {
    await page.click(place('parking'));
    assert.equal(await page.getAttribute('#near-view', 'aria-describedby'), null);
    assert.equal(await page.locator('#shore-view-note').count(), 0);
    await page.click('#back');
  }
  await page.click('#fold');
}

test('JB-025 JB-030 JB-032 JB-059 JB-144 JB-205 JB-L6 five viewpoints, layers and return on a small phone', async (t) => {
  const { page: p } = await open(t);
  await p.click('#enter');
  assert.equal(await p.inputValue('#pool'), '6177.53');
  assert.equal(await p.getAttribute('#book', 'aria-expanded'), 'false');
  assert.equal(await p.locator('#stops [data-place]').count(), 7);
  await p.evaluate(() => {
    THREE.Scene.prototype.onAfterRender = function (renderer, scene, camera) {
      if (renderer.domElement.closest('#map') && !renderer.getRenderTarget())
        window.mapFrame = { renderer, scene, camera };
    };
  });
  const depth = await p.inputValue('#depth');
  await compare(p);
  assert.equal(await p.inputValue('#pool'), '6181.32');
  assert.equal(await p.innerText('#pool-badge'), 'Dec 25, 2026 preview · 6181.32 ft');
  for (const [id, subject] of [
    ['parking', 'South Shore pin'],
    ['inlet', 'Shore from the lake'],
    ['bluff', 'Point from the lake'],
    ['wall', 'Shale shelf'],
    ['snag', 'Above the tree'],
  ]) {
    await angle(p, id);
    assert.equal(await p.innerText('#angle-note'), subject + (id === 'snag' ? ' · Point underwater' : ' · Model'));
    assert.equal(await p.getAttribute('#book', 'aria-expanded'), 'false');
    assert.match(await p.innerText('#gauge'), /Simulated water .+°F\s+Bubbles & Wink are ≈ .+ deep/);
    const png = await photo(p, id);
    assert.ok(
      await p.evaluate(() => {
        const rect = (id) => document.getElementById(id).getBoundingClientRect();
        return (
          rect('gauge').top >= rect('north').bottom &&
          rect('angle-note').bottom + 3 <= rect('pool-badge').top &&
          rect('angle-note').right + 4 <= rect('layers').left
        );
      }),
      'Readouts clear the compass and historical level at ' + id,
    );
    if (id === 'parking') await gravel(p);
    if (id === 'wall') {
      await mapLayer(p, 'ledges');
      assert.match(await p.innerText('#angle-note'), /Shale shelf · Shelves hidden/);
      assert.match(await p.textContent('#bubble-line'), /shelves are hidden/);
      await mapLayer(p, 'ledges');
      assert.equal(await p.innerText('#angle-note'), 'Shale shelf · Model');
    }
    if (id === 'inlet') {
      await p.click('#layers');
      await p.locator('#pool').press('Home');
      await p.click('#close-options');
      assert.equal(await p.inputValue('#pool'), '6170');
      await photo(p, 'low-inlet');
      await compare(p);
    }
    if (id === 'snag') {
      assert.match(await p.innerText('#gauge'), /^View S · Simulated water .+°F/);
      await horizon(p, png);
      await mapLayer(p, 'ledges');
      assert.equal(await p.innerText('#angle-note'), 'Above the tree · Point underwater');
      assert.equal(await p.getAttribute('#layers', 'aria-describedby'), 'angle-note');
      const checkLevel = async (level, covered) => {
        await p.click('#layers');
        await p.locator('#pool').evaluate((slider, feet) => {
          slider.value = feet;
          slider.dispatchEvent(new Event('input'));
        }, level);
        await p.locator('#close-options').press('Enter');
        assert.ok(await p.isVisible('#layers:focus'));
        assert.equal(await p.innerText('#angle-note'), 'Above the tree · ' + (covered ? 'Point underwater' : 'Model'));
        assert.equal(await p.getAttribute('#layers', 'aria-describedby'), covered ? 'angle-note' : null);
        const pin = p.locator('#pins button').filter({ hasText: 'The point' });
        await pin.waitFor({ state: covered ? 'hidden' : 'visible' });
      };
      // The pin is underwater before the adjacent gravel point disappears.
      await checkLevel(6178, false);
      await checkLevel(6178.27, false);
      await checkLevel(6178.28, true);
      await compare(p, '#pool-reset');
      assert.equal(await p.innerText('#angle-note'), 'Above the tree · Model');
      assert.equal(await p.getAttribute('#layers', 'aria-describedby'), null);
      await compare(p);
      assert.match(await p.textContent('#bubble-line'), /Look south/);
      await photo(p, 'bare-bank');
      await mapLayer(p, 'ledges');
      await horizon(p, await photo(p, 'shelves-restored'));
      await p.setViewportSize({ width: 749, height: 375 });
      await horizon(p, await photo(p, 'rotated'));
      await p.setViewportSize({ width: 320, height: 568 });
      await p.click('#night');
      await photo(p, 'night');
      await p.click('#night');
      const { x, y, width, height } = await p.locator('#map canvas').boundingBox();
      await p.mouse.move(x + width / 2, y + height / 2);
      await p.mouse.down();
      await p.mouse.move(x + width * 0.58, y + height / 2, { steps: 3 });
      await p.mouse.up();
      assert.doesNotMatch(await p.innerText('#angle-note'), /Above the tree|Point underwater/);
      assert.equal(await p.getAttribute('#layers', 'aria-describedby'), null);
      await p.click('#book');
      await qualification(p);
      assert.match(await p.innerText('#bubble-line'), /moved the view/);
      await p.click('#fold');
    }
    await back(p, id);
  }
  await compare(p, '#pool-reset');
  assert.equal(await p.inputValue('#pool'), '6177.53');
  assert.equal(await p.inputValue('#depth'), depth);
  await p.click('#overview');
  assert.ok(await p.isHidden('#angle-note'));
  assert.equal(new URL(p.url()).hash, '');
});

test('JB-025 JB-059 JB-116 JB-117 touch and right-click wait for a fresh, unobscured bed choice', async (t) => {
  const { page: p } = await open(t, { width: 390, height: 844 });
  await p.click('#enter');
  const original = await p.inputValue('#depth');
  await compare(p);
  await angle(p, 'wall');
  const canvas = p.locator('#map canvas');
  const { x, y, width, height } = await canvas.boundingBox();
  const center = { x: x + width / 2, y: y + height / 2 };
  const cdp = await p.context().newCDPSession(p);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [center] });
  const hidden = 'Rock detail hidden. Pick a point on the modeled slope.';
  await p.getByText(hidden, { exact: true }).waitFor();
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await photo(p, 'touch-measure');
  assert.equal(await p.innerText('#gauge'), hidden);
  assert.ok(await p.isHidden('#modal'));
  assert.ok(await p.isHidden('#tape'));
  await p.click('#measure');
  await p.click('#layers');
  await p.locator('#pool').press('End');
  assert.equal(await p.inputValue('#pool'), '6190');
  await p.click('#close-options');
  await photo(p, 'high');
  await p.mouse.click(center.x, center.y, { button: 'right' });
  assert.equal(await p.innerText('#gauge'), hidden);
  // The illustrated shelf camera is centered on (71, 35.847 + 3.2, -756).
  // At High, look through the rock to the model control (71, 35.847, -756).
  const range = Math.hypot(14, 17);
  const pitch = Math.atan2(2.8, range);
  const delta = Math.atan2(6, range) - pitch;
  const zoom = Math.max(.43, Math.min(1, (width / height) * 1.52));
  const py = center.y + (height * 0.5 * zoom * Math.tan(delta)) / Math.tan(22 * Math.PI / 180);
  await p.mouse.click(center.x, py);
  assert.match(await p.innerText('#gauge'), /Model · About 34\.2 ft deep/);
  await p.click('#spans');
  assert.match(await p.innerText('#content'), /Last point · 34\.2 ft deep/);
  await p.click('#close');
  assert.equal(await p.inputValue('#depth'), original);
  await p.click('#settings > summary');
  await p.click('#display-units');
  await p.keyboard.press('Escape');
  await p.waitForFunction(() => document.querySelector('#gauge').textContent.includes('10.4 m deep'));
  await photo(p, 'metric-measure');
  // A bed zoom retires the shelf viewpoint. Inspect after Done too,
  // since measurement temporarily hides all angle labels with CSS.
  await p.click('#spans');
  await p.getByRole('button', { name: 'Zoom to this point' }).click();
  await p.click('#measure');
  assert.equal(await p.getAttribute('#measure', 'aria-pressed'), 'false');
  await photo(p, 'after-bed-zoom');
  assert.ok(await p.isHidden('#angle-note'), 'Surface title survived a bed zoom');
  await p.click('#book');
  assert.equal(await p.innerText('#near-view'), 'Look along the shelf');
  await p.locator('#near-view').press('Enter');
  assert.ok(await p.isVisible('#book:focus'));
  await p.click('#measure');
  await p.mouse.click(center.x, py);
  assert.match(await p.innerText('#gauge'), /Model · About 10\.4 m deep/);
  await p.click('#layers');
  await p.locator('#pool').press('Home');
  assert.equal(await p.inputValue('#pool'), '6170');
  await p.click('#close-options');
  assert.ok(await p.isHidden('#tape'));
  assert.equal(await p.getAttribute('#measure', 'aria-pressed'), 'false');
  await photo(p, 'low');
  await compare(p, '#pool-reset');
  await p.click('#book');
  await p.locator('#near-view').press('Enter');
  await p.locator('#back').press('Enter');
  assert.ok(await p.isVisible(place('wall') + ':focus'));

  // The parking camera points toward the exposed bank at Low. Its center
  // ray meets the bed near (-16.12, 56.69, -33.33), 6.69 ft above water.
  await p.click('#fold');
  await p.click('#layers');
  await p.locator('#pool').press('Home');
  await p.click('#close-options');
  await angle(p, 'parking');
  await p.click('#measure');
  await p.mouse.click(center.x, center.y);
  assert.match(await p.innerText('#gauge'), /Model · About 2\.0 m above water/);
  await p.click('#settings > summary');
  await p.click('#display-units');
  await p.keyboard.press('Escape');
  await p.getByText(/Model · About 6\.7 ft above water/).waitFor();
  await photo(p, 'dry-measure');
});

for (const recover of [true, false])
  test(
    'JB-004 JB-060 JB-126 held shelves ' + (recover ? 'recover' : 'fail') + ' after a new meeting',
    async (t) => {
      const invitation = (meet) =>
        encode({
          date: '2027-06-19',
          time: '10:00',
          system: 'US',
          goal: 'Wildlife',
          host: 'Guide A',
          message: 'Practice meeting',
          meet,
          profile: {
            altitude: ['6178', 'ft'],
            depth: ['45', 'ft'],
            duration: ['20', 'min'],
            oxygen: ['21', '%'],
            start: ['3000', 'psi'],
            turn: ['1500', 'psi'],
            reserve: ['500', 'psi'],
          },
        });
      const { page: p, release } = await open(t, { link: invitation('First meeting'), delay: true });
      await p.waitForSelector('#arrival');
      assert.match(await p.innerText('#arrival'), /First meeting/);
      await p.click('#visit');
      assert.ok(await p.isHidden('#map canvas'));
      await p.click('#settings > summary');
      await p.click('#pro');
      await p.fill('#meet', 'Local draft only');
      await p.evaluate((hash) => (location.hash = hash), invitation('Revised shop'));
      await p.waitForSelector('#edition-view');
      assert.match(await p.innerText('#edition-text'), /Revised shop/);
      assert.ok(await p.isHidden('#copyLink'));
      await p.click('#close');
      await p.waitForSelector('#dossier');
      const check = async () => {
        assert.match(await p.innerText('#dossier'), /Revised shop/);
        assert.doesNotMatch(await p.innerText('#dossier'), /First meeting|Local draft only/);
        assert.match(await p.innerText('#meet-pin'), /Dive site · South Shore pin/);
        assert.equal(await p.inputValue('#meet'), 'Local draft only');
        assert.equal(await p.getAttribute('#pro', 'aria-pressed'), 'false');
        assert.equal(await p.inputValue('#url'), '');
        assert.ok(await p.isHidden('#manual'));
      };
      await check();
      release(recover);
      if (recover) await p.waitForSelector('body.ready #map canvas', { state: 'attached' });
      else
        await p.waitForFunction(() =>
          document.querySelector('#scene-status').textContent.includes('unavailable'),
        );
      await check();
      await p.click('#open-world');
      if (recover) {
        await angle(p, 'snag');
        await horizon(p, await photo(p, 'late-success'));
        const lost = await p.evaluate(() => {
          const canvas = document.querySelector('#map canvas');
          const ext = (canvas.getContext('webgl2') || canvas.getContext('webgl')).getExtension(
            'WEBGL_lose_context',
          );
          ext?.loseContext();
          return !!ext;
        });
        assert.ok(lost);
        await p.waitForFunction(() => !document.body.classList.contains('ready'));
      } else {
        await p.click(place('snag'));
      }
      assert.ok(await p.isHidden('#near-view'));
      assert.ok(await p.isHidden('#angle-note'));
      assert.ok(await p.isVisible('#story'));
      await qualification(p);
      await p.locator('#finds').scrollIntoViewIfNeeded();
      await p.screenshot({ path: join(CAPTURES, recover ? 'graphics-loss.png' : 'no-shelves.png') });
      await p.click('[data-tab=dossier]');
      await check();
    },
  );

// JB-017, JB-053, JB-054, JB-188. Exercise the browser's navigation and
// retained fragment using stale interfaces, without depending on a remote
// host or keeping a second, historical copy of the app in this repository.
test('JB-054 JB-188 a partial update can retry once before the guide opens', async (t) => {
  const browser = await chromium.launch({ executablePath: CHROME_PATH });
  t.after(() => browser.close());
  // Same scheduled dive and complete proposal as the writer in delivery.cjs.
  const link = encode({
    date: '2027-07-08',
    time: '11:00',
    meet: 'Practice shop',
    host: '',
    message: '',
    goal: 'Sunken tree',
    system: 'US',
    profile: {
      altitude: ['6178', 'ft'],
      depth: ['45', 'ft'],
      duration: ['20', 'min'],
      oxygen: ['21', '%'],
      start: ['3000', 'psi'],
      turn: ['1500', 'psi'],
      reserve: ['500', 'psi'],
    },
  });
  const html = readFileSync(join(STAGE, 'index.html'), 'utf8');
  const prior = html.replace('id="photo-level"', 'id="no-date-button"');
  const current = readFileSync(join(STAGE, 'src/outing.js'), 'utf8');
  const older = current.replace(/\n\s*pressureLabels,/, '');
  assert.notEqual(prior, html);
  assert.notEqual(older, current);
  const currentSite = readFileSync(join(STAGE, 'src/site.js'), 'utf8');
  // Keep the matching destination. The controller must check the route itself.
  const oldSite = currentSite + '\nSite.terrainEdition = 3;';
  const atlas = readFileSync(join(STAGE, 'src/atlas.js'), 'utf8');
  const oldAtlas = atlas.replace('terrainEdition: 4, sequence', 'terrainEdition: 3, sequence');
  assert.notEqual(atlas, oldAtlas);
  for (const variant of ['update', 'old reader', 'old route', 'old atlas', 'old cove', 'old replay',
    'old itinerary', 'old trinidad', 'query', 'closed', 'offline']) {
    const stale = variant.startsWith('old ');
    const p = await browser.newPage({ viewport: { width: 320, height: 568 }, reducedMotion: 'reduce' });
    // The test host can have no network interfaces. Control the browser
    // signal independently of the responses served from our local fixture.
    await p.addInitScript(
      (online) => Object.defineProperty(navigator, 'onLine', { value: online }),
      variant !== 'offline',
    );
    const requests = [],
      errors = [];
    const blocked = Promise.withResolvers(),
      release = Promise.withResolvers();
    p.on('pageerror', (e) => errors.push(e.name));
    const query = variant === 'query' ? '?v=older' : '';
    const parked = variant === 'closed';
    let restored = false;
    await p.route('**/*', async (route) => {
      const req = route.request();
      const url = req.url();
      const file = new URL(url).pathname.slice(new URL(base).pathname.length) || 'index.html';
      if (
        !url.startsWith(base) ||
        !Object.hasOwn(manifest, 'site/' + file) ||
        /invite=|Practice/.test(url + JSON.stringify(req.headers()))
      ) {
        errors.push('Off-package request or invitation in request');
        return route.abort();
      }
      if (file === 'index.html') {
        requests.push(url);
        if (requests.length > 3) return route.abort();
        if (!restored && !stale && requests.length === 1)
          return route.fulfill({ contentType: 'text/html', body: prior });
      }
      if (!restored && /^old (cove|itinerary|replay|trinidad)$/.test(variant) &&
          file === 'src/' + variant.slice(4) + '.js') {
        const code = readFileSync(join(STAGE, file), 'utf8');
        const staleModule = code.replace('terrainEdition: 4', 'terrainEdition: 3');
        assert.notEqual(code, staleModule);
        return route.fulfill({ contentType: 'text/javascript', body: staleModule });
      }
      if (file === 'src/atlas.js' && variant === 'old atlas' && !restored)
        return route.fulfill({ contentType: 'text/javascript', body: oldAtlas });
      if (file === 'src/site.js' && variant === 'old route' && !restored)
        return route.fulfill({ contentType: 'text/javascript', body: oldSite });
      if (file === 'src/outing.js' && variant === 'old reader' && !restored)
        return route.fulfill({ contentType: 'text/javascript', body: older });
      if (file === 'src/app.js' && parked) {
        blocked.resolve();
        await release.promise;
      }
      if (file === 'vendor/three.min.js') return route.abort();
      return route.fulfill({ path: join(STAGE, file) });
    });
    await p.goto(base + query + link, { waitUntil: 'commit' });
    if (parked) {
      await blocked.promise;
      await p.click('#enter');
      release.resolve();
    }
    if (variant !== 'update') {
      const status = variant === 'closed' ? '#static-guide' : '#pending';
      await p
        .locator(status)
        .filter({ hasText: /No invitation has opened/ })
        .waitFor();
      await p.waitForFunction(() => document.getElementById('edition-label').textContent === 'Update needed');
      assert.equal(new URL(p.url()).hash, link);
      assert.ok(await p.isEnabled('#enter'));
      assert.equal(await p.textContent('#load-label'), 'Open the guide');
      assert.ok(await p.isHidden('#hello'));
      assert.ok(await p.isHidden('#arrival'));
      assert.ok(await p.isHidden('#received'));
      assert.ok(await p.isHidden('#visit'));
      assert.ok(await p.isHidden('#plan'));
      assert.deepEqual(requests, stale ? [base, base + '?v=Trinidad4'] : [base + query]);
      if (stale) {
        const name = variant === 'old reader' ? 'mixed-version' : 'mixed-' + variant.slice(4);
        await p.screenshot({ path: join(CAPTURES, name + '.png') });
        restored = true;
        await p.getByRole('button', { name: 'Reload this page' }).click();
      }
    }
    if (variant === 'update' || stale) {
      await p.waitForSelector('#arrival');
      assert.match(await p.innerText('#arrival'), /Practice shop/);
      assert.match(await p.innerText('#arrival'), /11:00 AM MT/);
      assert.equal(await p.getAttribute('#edition-label', 'title'), 'Trinidad 4');
      assert.equal(await p.textContent('#edition-label'), 'Invitation');
      assert.equal(new URL(p.url()).hash, '');
      const urls = [base, base + '?v=Trinidad4'];
      if (restored) urls.push(base + '?v=Trinidad4');
      assert.deepEqual(requests, urls);
      await p.click('#visit');
      assert.match(await p.innerText('#dossier'), /Practice shop/);
      assert.match(await p.innerText('#dossier'), /45 ft/);
      assert.equal(await p.getAttribute('#pro', 'aria-pressed'), 'false');
    }
    await p.context().close();
    assert.deepEqual(errors, []);
  }
});

test('JB-025 JB-060 JB-188 an older terrain reader cannot repaint a new swim', async (t) => {
  const browser = await chromium.launch({ executablePath: CHROME_PATH });
  t.after(() => browser.close());
  const p = await browser.newPage({ viewport: { width: 320, height: 568 }, hasTouch: true });
  const errors = [];
  p.on('pageerror', e => errors.push(e.message));
  p.on('download', () => errors.push('Unexpected download'));
  const decoder = readFileSync(join(STAGE, 'src/terrain.js'), 'utf8');
  // A previous decoder can read its own tiles without asking which swim
  // is active. Force the caller to detect the conflict on every repaint.
  const stale = '((Site) => {\n' + decoder + '\n})();\nreadTrinidadTerrain.terrainEdition = 3;';
  let fault;
  await p.route('**/*', async (route) => {
    const url = route.request().url();
    const file = new URL(url).pathname.slice(new URL(base).pathname.length) || 'index.html';
    if (!url.startsWith(base) || !Object.hasOwn(manifest, 'site/' + file)) {
      errors.push('Off-package request');
      return route.abort();
    }
    if (fault === 'reader' && file === 'src/terrain.js')
      return route.fulfill({ contentType: 'text/javascript', body: stale });
    if (fault === 'scene' && file === 'src/scene.js')
      return route.fulfill({
        contentType: 'text/javascript',
        body: 'globalThis.createScene = () => { window.startedOldScene = true; throw Error("stale scene"); };',
      });
    if (fault !== 'scene' && file === 'vendor/three.min.js') return route.abort();
    return route.fulfill({ path: join(STAGE, file) });
  });
  const link = encode({ date: '2027-08-15', time: '11:00', system: 'US', meet: 'Practice shop',
    goal: 'Wildlife', host: '', message: '', profile: { depth: ['35', 'ft'], duration: ['20', 'min'] } });
  for (const scenario of ['reader', 'scene', 'restored']) {
    fault = scenario;
    await p.goto(base + '?trial=' + fault + link, { waitUntil: 'networkidle' });
    if (fault === 'scene') {
      await p.waitForFunction(() => document.querySelector('#scene-status').textContent.includes('unavailable'));
      assert.ok(await p.evaluate(() => typeof createScene === 'function' && !window.startedOldScene));
    }
    await p.tap('#visit');
    await p.waitForSelector('#itinerary:visible');
    assert.match(await p.innerText('#itinerary'), /Practice shop/);
    const map = '#itinerary .atlas';
    await p.tap(map + ' button:last-child');
    await p.locator('#guest-units').press('Enter');
    assert.match(await p.innerText(map + ' .atlas-title'), /^2 \//);
    assert.equal(await p.isHidden(map + ' canvas'), fault === 'reader');
    if (fault === 'reader') {
      assert.ok(await p.evaluate(() => !!readTrinidadTerrain(TrinidadGrid)));
      assert.match(await p.innerText(map + ' .fine'), /Map unavailable/);
      assert.ok(await p.evaluate(() => document.getElementById('levels').hidden));
    } else {
      assert.match(await p.innerText(map + ' .fine'), /NGVD 29/);
      assert.ok(await p.evaluate(() => !document.getElementById('levels').hidden));
    }
    assert.equal(await p.locator('a[download]').count(), 0);
  }
  assert.deepEqual(errors, []);
});
