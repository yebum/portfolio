import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const root = resolve('.');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.mp4': 'video/mp4' };
const server = createServer(async (req, res) => {
  try {
    const path = resolve(root, '.' + decodeURIComponent(new URL(req.url, 'http://localhost').pathname).replace(/\/$/, '/index.html'));
    if (!path.startsWith(root + sep)) { res.writeHead(403).end(); return; }
    res.setHeader('Content-Type', types[extname(path)] || 'application/octet-stream');
    res.end(await readFile(path));
  } catch { res.writeHead(404).end(); }
});
await new Promise(done => server.listen(0, '127.0.0.1', done));
let browser;
try {
  browser = await chromium.launch({ ...(process.env.TEST_BROWSER === 'chromium' ? {} : { channel: 'msedge' }), headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.addInitScript(() => {
    const NativeObserver = window.IntersectionObserver;
    window.testObserved = new Set();
    window.IntersectionObserver = class extends NativeObserver {
      observe(el) { window.testObserved.add(el); return super.observe(el); }
      unobserve(el) { window.testObserved.delete(el); return super.unobserve(el); }
    };
  });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', message => {
    const warning = message.text();
    // Drive's PDF renders despite its optional Google sign-in subframe being blocked by Google.
    if (warning.includes('Content Security Policy') && !warning.includes('report-only') && !warning.startsWith("Framing 'https://ogs.google.com/' violates")) errors.push(warning);
  });
  const base = `http://127.0.0.1:${server.address().port}`;
  // Hold the app module to inspect the actual pre-initialization header state.
  let releaseApp;
  const appGate = new Promise(resolve => { releaseApp = resolve; });
  await page.route('**/js/app.js*', async route => { await appGate; await route.continue(); });
  await page.goto(base + '/', { waitUntil: 'commit' });
  await page.locator('#nav').waitFor({ state: 'attached' });
  await page.waitForFunction(() => getComputedStyle(document.querySelector('#nav')).position === 'sticky');
  assert.equal(await page.locator('#nav').evaluate(el => getComputedStyle(el).opacity), '1', 'header is visible before app initialization');
  releaseApp();
  await page.waitForLoadState('load');
  await page.unroute('**/js/app.js*');
  assert.equal(await page.locator('#nav').evaluate(el => getComputedStyle(el).opacity), '1', 'header stays visible after initialization');
  assert.ok(await page.locator('#orbit .orbit-stick').evaluate(el => { const r = el.getBoundingClientRect(); return r.top < 120 && Math.abs(r.bottom - innerHeight) <= 2; }), 'timeline orbit is the first screen');
  assert.ok(await page.locator('#orbit canvas').evaluate(c => c.width > 0 && c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some((v, i) => i % 4 === 3 && v > 0)), 'orbit draws the timeline');
  assert.deepEqual(await page.locator('#nav-links a').allTextContents(), ['Work', 'Awards & Experience', 'Contact'], 'header links to work, awards and experience, and contact');
  await page.locator('#showreel').evaluate(el => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await page.waitForTimeout(200);
  assert.ok(await page.locator('.showreel-stage').evaluate(el => el.getBoundingClientRect().top < innerHeight / 3), 'scrolling on reaches the reel');
  assert.equal(await page.locator('.showreel-veil, .showreel-slogan, .showreel-hint').count(), 0, 'cover has no reveal overlay or decorative instructions');
  assert.equal(await page.locator('#showreel .showreel-slide.is-active img').first().evaluate(el => getComputedStyle(el).filter), 'none', 'first artwork starts in colour');
  const stageBox = await page.locator('.showreel-stage').boundingBox();
  await page.mouse.move(stageBox.x + stageBox.width * .75, stageBox.y + stageBox.height * .3);
  assert.equal(await page.locator('#showreel-count').textContent(), '01 / 05', 'moving over the image does not change projects');
  await page.locator('[data-slide="1"]').hover();
  await page.waitForFunction(() => document.querySelector('#showreel-count').textContent === '02 / 05');
  assert.equal(await page.locator('#showreel .showreel-slide.is-active img').first().evaluate(el => getComputedStyle(el).filter), 'none', 'selected artwork also stays in colour');
  await page.mouse.move(stageBox.x + stageBox.width * .5, stageBox.y - 40);
  await page.waitForTimeout(700);
  for (const viewport of [{width:1440,height:1000},{width:768,height:1024},{width:375,height:812}]) {
    await page.setViewportSize(viewport);
    await page.locator('#showreel').evaluate(el => el.scrollIntoView({block:'start',behavior:'instant'}));
    await page.waitForTimeout(1100);
    const media = await page.evaluate(() => {
      const stage = document.querySelector('.showreel-stage').getBoundingClientRect();
      const nav = document.querySelector('#nav').getBoundingClientRect();
      return {top:stage.top,bottom:stage.bottom,navBottom:nav.bottom,height:innerHeight,
        images:[...document.querySelectorAll('#showreel .showreel-slide img')].map(img => {
          const box=img.getBoundingClientRect(), style=getComputedStyle(img);
          return {fit:style.objectFit,animation:style.animationName,left:box.left,right:box.right,top:box.top,bottom:box.bottom};
        }),left:stage.left,right:stage.right};
    });
    assert.ok(media.top >= media.navBottom - 1 && media.bottom <= media.height + 2, 'entire reel fits below header');
    assert.equal(await page.locator('.intro-after').count(), 0, 'nothing sits between the reel and the projects');
    assert.ok(media.left >= 0 && media.right <= viewport.width, 'reel stays within viewport width');
    assert.equal(await page.locator('#showreel .showreel-slide--lab img').first().evaluate(el => getComputedStyle(el).objectFit), 'cover', 'reel keeps edge-to-edge artwork');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'landing and reel have no horizontal overflow');
    if (process.env.UI_SCREENSHOT_DIR) await page.screenshot({path:resolve(process.env.UI_SCREENSHOT_DIR,`reel-fit-${viewport.width}.png`)});
  }
  await page.setViewportSize({width:1440,height:1000});
  // The About text and the Process page were removed: old addresses land on a section that exists.
  for (const [from, to] of [['/process/', '#/index'], ['/#/process/MATMI', '#/index'], ['/#/about', '#/recognition'], ['/letter/', '#/']]) {
    await page.goto('about:blank');
    await page.goto(base + from);
    await page.waitForFunction(hash => location.pathname === '/' && (location.hash || '#/') === hash, to);
    assert.equal(await page.locator('#home').isVisible(), true, `${from} opens the home page`);
  }
  assert.equal(await page.locator('#about, #process, .project-process-link').count(), 0, 'About and Process are gone');
  await page.setViewportSize({width:1440,height:1000});
  for (const language of ['', '?lang=en']) {
    await page.goto(base + '/' + language);
    await page.waitForFunction(() => document.querySelector('#index-list').children.length > 0 && document.querySelector('#showreel .showreel-slide.is-active img').complete);
    assert.equal(await page.locator('#index-list [data-reveal]').last().evaluate(el => el.classList.contains('in')), false, 'offscreen cards wait for scrolling');
    assert.equal(await page.locator('.ascii-background, .ascii-toggle').count(), 0, 'ASCII logo background is removed');
    if (process.env.UI_SCREENSHOT_DIR) await page.screenshot({ path: resolve(process.env.UI_SCREENSHOT_DIR, language ? 'reel-en.png' : 'reel-ko.png') });
    assert.equal(await page.locator('#intro-title').textContent(), 'Yebum Ko Portfolio', 'reel keeps a screen-reader heading');
    assert.equal(await page.locator('.showreel-slogan, .showreel-hint').count(), 0, 'reel has no overlaid slogan or instruction');
    assert.equal(await page.locator('#landing').count(), 0, 'separate intro screen is removed');
    assert.equal(await page.locator('#home h1').count(), 1, 'home keeps a single page heading');
    if (language) {
      const feeld = await page.evaluate(() => window.PORTFOLIO.projects.find(p => p.id === 'FEELD'));
      assert.ok(feeld.details.some(d => d.k === 'Tools & technology' && d.v.includes('Unity')), 'English retains technical information');
      assert.equal(feeld.media.images.find(image => image.src === 'FEELD-Forest').label, 'FEELD · Reconstructed forest', 'English gallery descriptions retain their meaning');
    }
    await page.locator('[data-slide="2"]').hover();
    await page.waitForFunction(() => document.querySelector('#showreel-count').textContent === '03 / 05');
    assert.equal(await page.locator('#showreel-count').textContent(), '03 / 05', 'hover selects a project');
    if (!language) {
      const prize = page.locator('#awards .award-prize').first();
      const prizeStyle = await prize.evaluate(el => ({ color: getComputedStyle(el).color, background: getComputedStyle(el).backgroundColor }));
      await prize.hover();
      assert.deepEqual(await prize.evaluate(el => ({ color: getComputedStyle(el).color, background: getComputedStyle(el).backgroundColor })), prizeStyle, 'noninteractive prize badges do not change on hover');
    }
    assert.equal(await page.locator('#index-list a[href="#/work/FEELD"]').count(), 1, 'FEELD appears in the project index');
    assert.equal(await page.locator('#index-list a[href="#/work/FlatDepth"]').count(), 1, 'Flat Depth appears in the project index');
    assert.equal(await page.locator('#index-list a[href="#/work/FlatDepth"] .row-award .award-icon').count(), 1, 'selected Flat Depth has the recognition icon');
    assert.equal(await page.locator('.legend .award-icon').count(), 1, 'the index legend uses the same recognition icon');
    assert.equal(await page.locator('#award-count').textContent(), '14', 'recognition count includes the museum selection and Dalant award');
    assert.equal(await page.locator('#awards .award-row').count(), 14, 'all awards remain in the redesigned list');
    assert.deepEqual(await page.locator('#awards .award-year').allTextContents(), ['2026', '2025'], 'awards are separated by year');
    assert.equal(await page.locator('#awards').evaluate(el => el.tagName), 'OL', 'awards have list semantics');
    // The exact award day and its host live in js/data.js for reference; the page shows the month only.
    const awardRecord = await page.evaluate(() => ({
      loose: window.PORTFOLIO.awards.filter(a => !/^\d{4}-\d{2}-\d{2}$/.test(a.date) || a.date.slice(0, 7).replace('-', '.') !== a.year || !a.host).map(a => a.title),
      shown: window.PORTFOLIO.awards.filter(a => document.documentElement.outerHTML.includes(a.date)).map(a => a.date),
    }));
    assert.deepEqual(awardRecord, { loose: [], shown: [] }, 'every award keeps its exact date and host in the data, and the page does not print the date');
    assert.equal(await page.locator('#education').count(), 0, 'education is removed from the site');
    assert.equal(await page.locator('#recognition #experience .cv-row').count(), 21, 'experience sits beside the awards in the recognition section');
    assert.equal(await page.locator('#experience .cv-row:visible').count(), 21, 'every experience is visible without expanding');
    assert.deepEqual(await page.locator('#experience .cv-year').allTextContents(), ['2026', '2025'], 'experience is separated by year');
    const recBox = await page.locator('#recognition .rec-grid').boundingBox();
    assert.ok(recBox.height < 1100, `awards and experience fit in a compact block (${Math.round(recBox.height)}px)`);
    const flatDepthRecognition = page.locator('#awards .award-row').filter({ has: page.locator('.award-project', { hasText: 'Flat Depth' }) });
    assert.equal(await flatDepthRecognition.count(), 1, 'Flat Depth selection appears in recognition');
    assert.match(await flatDepthRecognition.locator('.award-prize').textContent(), language ? /Selected work/ : /선정작/);
    assert.match(await flatDepthRecognition.locator('a[target="_blank"]').getAttribute('href'), /science\.go\.kr/);
    assert.equal(await page.locator('#index-list a[href="#/work/AllAllowed"]').count(), 1, 'All Allowed appears in the project index');
    assert.deepEqual(await page.evaluate(() => window.PORTFOLIO.projects.flatMap(project => [project.cover, ...project.media.images.map(image => image.src)]).filter(name => !window.PORTFOLIO_IMAGE_SIZES[name])), [], 'all project images have intrinsic dimensions');
    await page.waitForTimeout(300);
    await page.locator('#showreel').evaluate(el => el.scrollIntoView({block:'start',behavior:'instant'}));
    await page.waitForFunction(() => document.querySelectorAll('#showreel .showreel-slide img[src]').length >= 2);
    assert.ok(await page.locator('#showreel .showreel-slide img[src]').count() >= 2, 'reel prepares the selected image and nearby images');
    assert.deepEqual(await page.locator('#showreel .showreel-slide').evaluateAll(slides => slides.map(slide => slide.getAttribute('href').split('/').pop())),
      ['Neuroscape', 'FEELD', 'YOUNHA', 'MATMI', 'GetTheOceanSummerReady'],
      'featured reel covers recent, documented work across disciplines without repeating XMF artists');
    await page.locator('[data-slide="3"]').click();
    await page.waitForFunction(() => document.querySelector('#showreel-count').textContent.startsWith('04'));
    assert.equal(await page.locator('#showreel .showreel-slide--app img').evaluateAll(images => images.filter(img => img.complete && img.naturalWidth > 0).length), 3, 'MATMI reel shows all three app screens');
    if (process.env.UI_SCREENSHOT_DIR && !language) {
      await page.locator('#showreel').evaluate(el => el.scrollIntoView({block:'start',behavior:'instant'}));
      await page.waitForTimeout(900);
      await page.screenshot({path:resolve(process.env.UI_SCREENSHOT_DIR,'matmi-reel.png')});
      await page.setViewportSize({width:390,height:844});
      await page.locator('#nav').evaluate(el => el.classList.remove('is-open'));
      await page.locator('#showreel').evaluate(el => el.scrollIntoView({block:'start',behavior:'instant'}));
      await page.waitForTimeout(350);
      await page.screenshot({path:resolve(process.env.UI_SCREENSHOT_DIR,'matmi-reel-mobile.png')});
      await page.setViewportSize({width:1440,height:1000});
    }
    await page.locator('[data-slide="4"]').click();
    await page.waitForFunction(() => document.querySelector('#showreel-count').textContent.startsWith('05'));
    assert.equal(await page.locator('#showreel .showreel-slide.is-active img').evaluate(img => img.naturalWidth > 0), true);
    await page.locator('#index').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'start' }));
    await page.waitForFunction(() => [...document.querySelectorAll('#index-list [data-reveal]')].slice(0, 3).every(el => el.classList.contains('in')));
    await page.waitForTimeout(950);
    assert.equal(await page.locator('#index-list [data-reveal]').first().evaluate(el => getComputedStyle(el).transform), 'none', 'scroll entrance finishes without leaving cards displaced');
    if (process.env.SCROLL_SCREENSHOT && !language) await page.screenshot({ path: process.env.SCROLL_SCREENSHOT });
    await page.locator('#index-list > li').nth(7).scrollIntoViewIfNeeded();
    await page.waitForFunction(() => [...document.querySelectorAll('#index-list > li img')].slice(0, 8).every(img => img.complete && img.naturalWidth));
    await page.waitForTimeout(100);
    const cards = await page.locator('.index.is-grid .index-list > li').evaluateAll(items => items.slice(0, 8).map(el => {
      const img = el.querySelector('img');
      const box = img.getBoundingClientRect(), card = el.getBoundingClientRect();
      return { width: Math.round(box.width), height: Math.round(box.height), naturalRatio: img.naturalWidth / img.naturalHeight, left: Math.round(card.left), top: Math.round(card.top), bottom: Math.round(card.bottom) };
    }));
    assert.equal(new Set(cards.slice(0, 3).map(card => card.width)).size, 1, 'columns have equal widths');
    assert.equal(new Set(cards.map(card => card.height)).size, 1, 'thumbnails share one height');
    assert.ok(cards.every(card => Math.abs(card.width / card.height - 16 / 9) < .02), 'thumbnails are framed at 16:9');
    assert.equal(new Set(cards.slice(0, 3).map(card => card.top)).size, 1, 'newest three projects lead each column');
    if (process.env.GALLERY_SCREENSHOT_DIR && !language) {
      await page.locator('#index-list > li').first().evaluate(el => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
      await page.screenshot({ path: resolve(process.env.GALLERY_SCREENSHOT_DIR, 'gallery-desktop.png') });
    }
    const total = await page.locator('#index-list > li').count();
    await page.locator('[data-filter="all"]').focus();
    await page.keyboard.press('ArrowRight');
    await page.waitForFunction(() => document.querySelector('[data-filter="media"]').getAttribute('aria-selected') === 'true' && !document.querySelector('#filters').hasAttribute('aria-busy'));
    assert.equal(await page.locator('[data-filter="media"]').getAttribute('tabindex'), '0', 'keyboard navigation selects and focuses the category');
    await page.keyboard.press('Home');
    await page.waitForFunction(() => document.querySelector('[data-filter="all"]').getAttribute('aria-selected') === 'true' && !document.querySelector('#filters').hasAttribute('aria-busy'));
    assert.equal(await page.locator('#work-search').count(), 0, 'project search is removed');
    let checkedFilterMotion = false;
    for (const filter of await page.locator('[data-filter]').all()) {
      const key = await filter.getAttribute('data-filter');
      await filter.click();
      const expected = await page.evaluate(key => window.PORTFOLIO.projects.filter(p => (key === 'all' || p.disciplines.includes(key))).length, key);
      await page.waitForFunction(({ key, expected }) => document.querySelector(`[data-filter="${key}"]`)?.getAttribute('aria-selected') === 'true' && document.querySelectorAll('#index-list > li:not([hidden])').length === expected, { key, expected });
      assert.equal(await page.locator('#index-list > li:not([hidden])').count(), expected);
      if (!language && key !== 'all' && !checkedFilterMotion) {
        assert.equal(await page.locator('#index-list').evaluate(list => list.getAnimations({ subtree: true }).length > 0), true, 'filter change animates cards');
        checkedFilterMotion = true;
      }
    }
    await page.evaluate(() => {
      const filters = [...document.querySelectorAll('[data-filter]')];
      filters[1].click(); filters[2].click(); filters[3].click();
    });
    await page.waitForFunction(() => document.querySelectorAll('#index-list > li:not([hidden])').length === window.PORTFOLIO.projects.filter(p => p.disciplines.includes(document.querySelectorAll('[data-filter]')[3].dataset.filter)).length && !document.querySelector('#filters').hasAttribute('aria-busy'));
    assert.equal(await page.locator('#index > .row-link').count(), 0, 'filtering does not duplicate cards');
    assert.equal(await page.locator('#index-list > li:not([hidden])').evaluateAll(items => items.every(item => getComputedStyle(item).opacity === '1')), true, 'cards finish fully visible');
    await page.locator('[data-filter="all"]').click();
    await page.waitForFunction(() => document.querySelectorAll('#index-list > li:not([hidden])').length === window.PORTFOLIO.projects.length && !document.querySelector('#filters').hasAttribute('aria-busy'));
    await page.locator('[data-view="list"]').click();
    await page.locator('[data-filter]').nth(1).click();
    await page.waitForFunction(() => document.querySelectorAll('#index-list > li:not([hidden])').length === window.PORTFOLIO.projects.filter(p => p.disciplines.includes('media')).length && !document.querySelector('#filters').hasAttribute('aria-busy'));
    await page.locator('[data-filter="all"]').click();
    await page.waitForFunction(() => document.querySelectorAll('#index-list > li:not([hidden])').length === window.PORTFOLIO.projects.length && !document.querySelector('#filters').hasAttribute('aria-busy'));
    await page.locator('[data-view="grid"]').click();
    await page.locator('#index-list a[href="#/work/Neuroscape"]').click();
    await page.waitForFunction(() => !document.querySelector('#detail').hidden);
    assert.ok(await page.locator('.pd-hero img').getAttribute('srcset'));
    await page.locator('.pd-step a').last().click();
    await page.waitForTimeout(100);
    assert.equal(await page.evaluate(() => [...window.testObserved].filter(el => !el.isConnected).length), 0, 'no detached reveal observers');
    await page.goto(base + '/' + language + '#/work/%ZZ');
    await page.waitForFunction(() => location.hash === '#/index' && !document.querySelector('#home').hidden);
    await page.goto(base + '/' + language + '#/work/__proto__');
    await page.waitForFunction(() => location.hash === '#/index');
    assert.equal(await page.locator('#index-list > li:not([hidden])').count(), total);
    assert.equal(await page.locator('html').getAttribute('lang'), language ? 'en' : 'ko');
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://www.yebumko.com/');
    assert.equal(await page.locator('meta[property="og:image"]').getAttribute('content'), 'https://www.yebumko.com/assets/img/AllAllowed-Stage.webp');
    // The home page introduces itself by name only, in the tab and in link previews.
    assert.equal(await page.title(), 'Yebum Ko', 'the home tab shows the name only');
    for (const name of ['og:title', 'og:description']) assert.equal(await page.locator(`meta[property="${name}"]`).getAttribute('content'), 'Yebum Ko', `${name} is the name only`);
    for (const icon of await page.locator('link[rel="icon"]').evaluateAll(els => els.map(el => el.href))) assert.equal((await page.request.get(icon)).status(), 200, `${icon} exists`);
    for (const projectId of ['FEELD', 'FlatDepth', 'AllAllowed', 'Seungmu', 'TimeOfExtinction']) {
      await page.goto(base + '/' + language + '#/work/' + projectId);
      await page.waitForFunction(() => !document.querySelector('#detail').hidden);
      await page.waitForFunction(() => document.querySelector('.pd-hero img')?.complete && document.querySelector('.pd-hero img')?.naturalWidth > 0);
      assert.ok(await page.locator('.pd-hero img').evaluate(img => img.complete && img.naturalWidth > 0), projectId + ' detail cover loads');
      assert.doesNotMatch((await page.locator('.cs-row h3').allTextContents()).join('\n'), /^(Problem|Solution|Result)$/m, projectId + ' has its own story headings');
      assert.equal(await page.locator('.pd-next .next-card').count(), 2, 'previous and next links are both visible');
      assert.equal(await page.locator('.pd-next .next-card img').count(), 0, 'project navigation is visually distinct from image gallery');
      if (projectId === 'FlatDepth') {
        assert.match(await page.locator('.pd-hero .chip--award').textContent(), language ? /Selection/ : /선정/);
        assert.equal(await page.locator('.embed video[controls]').count(), 2, 'both spatial demo films are embedded');
        assert.equal(await page.locator('.pd-gallery figure').count(), 7, 'seven simulation images accompany the cover');
        assert.match(await page.locator('.pd-lead').textContent(), language ? /simulation/ : /시뮬레이션/, 'demo status is explicit');
        assert.match(await page.locator('#detail').textContent(), language ? /before physical installation/ : /현장 설치 전/, 'installation is not presented as complete');
      }
      if (projectId === 'Seungmu') {
        assert.equal(await page.locator('.cs-row').count(), 2, 'Seungmu has performance and visual sequence sections');
        assert.match(await page.locator('.cs').textContent(), language ? /Yongjusa Temple/ : /용주사/);
        assert.match(await page.locator('.cs').textContent(), language ? /two dancers/ : /두 무용수/);
      }
      if (projectId === 'TimeOfExtinction') {
        assert.doesNotMatch(await page.locator('#detail').textContent(), /\bMCP\b/i, 'Jambinai page does not mention MCP');
        assert.equal(await page.locator('.pd-gallery figure').count(), 5, 'Jambinai gallery adds five artwork stills beside the performance cover');
        assert.equal(await page.locator('.pd-gallery img[src*="TouchDesigner"]').count(), 0, 'old tool screenshot is removed');
      }
      if (projectId === 'AllAllowed') {
        assert.equal(await page.locator('.cs-row').count(), 3, 'media artwork uses three narrative sections');
        assert.match(await page.locator('.cs-row h3').first().textContent(), language ? /About the work/ : /작품 소개/);
        assert.equal(await page.locator('.embed video[controls]').count(), 3, 'local videos are visible without opening a preview');
        assert.equal(await page.locator('a[href*="APZy_vtx5nM"]').count(), 0, 'old YouTube video is removed');
        if (!language) {
          await page.locator('.embed video').first().scrollIntoViewIfNeeded();
          await page.waitForFunction(() => document.querySelector('.embed video')?.readyState >= 1);
          assert.ok(await page.locator('.embed video').first().evaluate(video => video.duration > 208 && video.duration < 210), 'MAP film video metadata loads');
        }
      }
      if (projectId === 'FEELD') {
        // FEELD's film is the 30-second play capture; the old YouTube film is removed.
        assert.equal(await page.locator('.embed video[src$="FEELD-Play.mp4"], .embed video source[src$="FEELD-Play.mp4"]').count(), 1, 'FEELD play film is a local video');
        assert.equal(await page.locator('.embed iframe[src*="kct4n-Z3w1A"]').count(), 0, 'old YouTube film is removed');
        assert.equal(await page.locator('.pdf-view .deck-viewer[data-deck="FEELD"] .deck-img[src$="FEELD/01.webp"]').count(), 1, 'deck pages are shown as images');
        assert.equal(await page.locator('a[download], a[href$=".pdf"], iframe[src$=".pdf"], iframe[src*="drive.google.com"]').count(), 0, 'no PDF file or download link is offered');
        await page.locator('.pdf-view [data-deck-step="1"]').click();
        assert.equal(await page.locator('.pdf-view .deck-count').textContent(), '02 / 32', 'deck viewer turns pages');
        assert.equal(await page.locator('.pdf-view .deck-img').getAttribute('src'), 'assets/decks/FEELD/02.webp');
        assert.equal(await page.locator('.embed video[controlslist*="nodownload"]').count(), 1, 'video player hides its download menu');
        assert.equal(await page.evaluate(() => { const ev = new MouseEvent('contextmenu', { bubbles: true, cancelable: true }); document.querySelector('.pd-gallery img').dispatchEvent(ev); return ev.defaultPrevented; }), true, 'image context menu is blocked');
        await page.locator('.pd-gallery .pd-gallery-open').first().click();
        await page.waitForFunction(() => document.querySelector('#gallery-viewer').open && document.querySelector('#gallery-viewer-image').naturalWidth > 0);
        assert.equal(await page.locator('#gallery-viewer-count').textContent(), '01 / 15', 'gallery viewer also steps through the making figures');
        assert.equal(await page.locator('.making-code').count(), 0, 'making section has no code excerpt');
        assert.equal(await page.locator('#making .making-step').count(), 3, 'making section has planning, design and development steps');
        if (process.env.GALLERY_SCREENSHOT_DIR && !language) {
          await page.screenshot({ path: resolve(process.env.GALLERY_SCREENSHOT_DIR, 'project-gallery-viewer.png') });
        }
        await page.locator('[data-gallery-next]').click();
        assert.equal(await page.locator('#gallery-viewer-count').textContent(), '02 / 15');
        await page.keyboard.press('ArrowLeft');
        assert.equal(await page.locator('#gallery-viewer-count').textContent(), '01 / 15', 'gallery viewer also steps through the making figures');
        assert.equal(await page.locator('.making-code').count(), 0, 'making section has no code excerpt');
        assert.equal(await page.locator('#making .making-step').count(), 3, 'making section has planning, design and development steps');
        await page.keyboard.press('Escape');
        assert.equal(await page.locator('#gallery-viewer').evaluate(el => el.open), false);
      }
    }
  }
  const staticPage = await readFile(resolve(root, 'work', 'FEELD', 'index.html'), 'utf8');
  assert.match(staticPage, /<link rel="canonical" href="https:\/\/www\.yebumko\.com\/work\/FEELD\/">/);
  assert.match(staticPage, /<main id="detail" class="view"><article/);
  assert.match(await readFile(resolve(root, 'sitemap.xml'), 'utf8'), /https:\/\/www\.yebumko\.com\/work\/AllAllowed\//);
  await page.goto(base + '/work/FEELD/');
  await page.waitForFunction(() => !document.querySelector('#detail').hidden && document.querySelector('#pd-title')?.textContent === 'FEELD');
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://www.yebumko.com/work/FEELD/');
  assert.ok(await page.locator('.pd-hero img').evaluate(img => img.complete && img.naturalWidth > 0), 'clean project route loads the cover');
  if (process.env.GALLERY_SCREENSHOT_DIR) {
    await page.waitForTimeout(800);
    await page.screenshot({ path: resolve(process.env.GALLERY_SCREENSHOT_DIR, 'project-direct.png') });
  }
  await page.locator('#open-inquiry').click();
  assert.equal(await page.locator('#inquiry-note').count(), 0, 'instruction paragraph is removed');
  await page.locator('[name="title"]').fill('새 전시 비주얼');
  await page.locator('[name="introduction"]').fill('테스트 팀');
  await page.locator('[name="email"]').fill('hello@example.com');
  await page.locator('[name="content"]').fill('공연 비주얼 협업 문의입니다.');
  assert.equal(await page.locator('#inquiry-form').getAttribute('action'), 'https://formsubmit.co/koyebum1@naver.com');
  assert.equal(await page.locator('#inquiry-form').getAttribute('enctype'), 'multipart/form-data');
  assert.equal(await page.locator('#inquiry-subject').inputValue(), '[Portfolio] 새 전시 비주얼');
  assert.equal(await page.locator('#inquiry-replyto').inputValue(), 'hello@example.com');
  assert.equal(await page.locator('#inquiry-dialog').evaluate(dialog => dialog.open), true);
  if (process.env.GALLERY_SCREENSHOT_DIR) await page.screenshot({ path: resolve(process.env.GALLERY_SCREENSHOT_DIR, 'project-inquiry.png') });
  await page.locator('#inquiry-file').setInputFiles({ name: 'wrong.txt', mimeType: 'text/plain', buffer: Buffer.from('test') });
  await page.locator('#inquiry-submit').click();
  assert.match(await page.locator('#inquiry-status').textContent(), /PNG, JPG 또는 PDF/);
  assert.equal(await page.locator('#inquiry-dialog').evaluate(dialog => dialog.open), true, 'invalid attachment does not submit');
  await page.locator('#inquiry-file').setInputFiles({ name: 'oversize.png', mimeType: 'image/png', buffer: Buffer.alloc(10 * 1024 * 1024 + 1) });
  await page.locator('#inquiry-submit').click();
  assert.match(await page.locator('#inquiry-status').textContent(), /10MB/);
  await page.locator('#inquiry-file').setInputFiles({ name: 'reference.png', mimeType: 'image/png', buffer: Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]) });
  let submission;
  await page.route('https://formsubmit.co/koyebum1@naver.com', async route => {
    submission = { method: route.request().method(), contentType: route.request().headers()['content-type'], body: route.request().postDataBuffer().toString('utf8') };
    await route.fulfill({ status: 200, contentType: 'text/html', body: '<title>Mock FormSubmit</title>' });
  });
  await page.locator('#inquiry-submit').click();
  await page.waitForURL('https://formsubmit.co/koyebum1@naver.com');
  assert.equal(submission.method, 'POST');
  assert.match(submission.contentType, /^multipart\/form-data; boundary=/);
  assert.match(submission.body, /hello@example\.com/);
  assert.match(submission.body, /\[Portfolio\] 새 전시 비주얼/);
  assert.match(submission.body, /filename="reference\.png"/);
  await page.unroute('https://formsubmit.co/koyebum1@naver.com');
  await page.goto(base + '/work/AllAllowed/?lang=en');
  await page.waitForFunction(() => !document.querySelector('#detail').hidden);
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  assert.equal(await page.locator('#inquiry-title').textContent(), 'Project inquiry');
  assert.equal(await page.locator('#inquiry-note').count(), 0);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base + '/work/Neuroscape/');
  await page.locator('#nav-menu').click();
  assert.equal(await page.locator('#nav-menu').getAttribute('aria-expanded'), 'true', 'mobile menu opens');
  assert.equal(await page.locator('#nav-menu span').textContent(), 'Close', 'menu action changes to Close');
  // The menu fades in over .25s; wait for it instead of sampling the first frame.
  await page.locator('#nav-links').waitFor({ state: 'visible', timeout: 2000 });
  await page.locator('#nav-menu').click();
  assert.equal(await page.locator('#nav-menu').getAttribute('aria-expanded'), 'false', 'mobile menu closes');
  // From an English project page the awards link lands on the home section and stays in English.
  await page.goto(base + '/work/Neuroscape/?lang=en');
  await page.waitForFunction(() => !document.querySelector('#detail').hidden);
  await page.locator('#nav-menu').click();
  await page.locator('#nav-links').waitFor({ state: 'visible', timeout: 2000 });
  await page.locator('#nav-links [data-nav="recognition"]').click();
  await page.waitForFunction(() => location.pathname === '/' && location.hash === '#/recognition' && document.querySelector('#awards')?.children.length > 0);
  assert.equal(await page.locator('html').getAttribute('lang'), 'en', 'leaving a project page keeps English');
  // The header is sticky under a smooth scroll here; press it directly so Playwright does not scroll the page to reach it.
  await page.locator('#nav-menu').evaluate(el => el.click());
  await page.locator('#nav-links').waitFor({ state: 'visible', timeout: 2000 });
  await page.locator('#nav-links [data-nav="index"]').evaluate(el => el.click());
  await page.waitForFunction(() => location.hash === '#/index');
  assert.equal(await page.locator('#nav-menu span').textContent(), 'Menu', 'menu action returns to Menu after choosing a link');
  await page.goto(base + '/');
  await page.waitForFunction(() => document.querySelector('#index-list').children.length > 0);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'no mobile overflow');
  await page.locator('#open-inquiry').click();
  assert.equal(await page.locator('#inquiry-dialog').evaluate(dialog => dialog.getBoundingClientRect().width <= innerWidth), true, 'inquiry fits mobile viewport');
  if (process.env.GALLERY_SCREENSHOT_DIR) await page.screenshot({ path: resolve(process.env.GALLERY_SCREENSHOT_DIR, 'project-inquiry-mobile.png') });
  await page.locator('.inquiry-close').click();
  await page.locator('#index-list > li').nth(2).scrollIntoViewIfNeeded();
  await page.waitForFunction(() => [...document.querySelectorAll('#index-list > li img')].slice(0, 3).every(img => img.complete && img.naturalWidth));
  assert.ok(await page.locator('.index.is-grid .row-thumb img').evaluateAll(items => items.slice(0, 3).every(img => Math.abs(img.getBoundingClientRect().width / img.getBoundingClientRect().height - img.naturalWidth / img.naturalHeight) < .02)), 'mobile images keep natural proportions');
  await page.route('**/GetTheOceanSummerReady*.webp', async route => {
    await new Promise(done => setTimeout(done, 300));
    await route.continue();
  });
  await page.locator('[data-slide="4"]').dispatchEvent('click');
  await page.locator('[data-slide="0"]').dispatchEvent('click');
  await page.waitForTimeout(600);
  assert.match(await page.locator('#showreel-count').textContent(), /^01/);
  if (process.env.GALLERY_SCREENSHOT_DIR) {
    await page.locator('#index-list > li').nth(2).scrollIntoViewIfNeeded();
    await page.waitForFunction(() => [...document.querySelectorAll('#index-list > li img')].slice(0, 3).every(img => img.complete && img.naturalWidth));
    await page.locator('#index-list > li').first().evaluate(el => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
    await page.screenshot({ path: resolve(process.env.GALLERY_SCREENSHOT_DIR, 'gallery-mobile.png') });
  }
  await page.locator('#showreel').evaluate(el => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await page.waitForFunction(() => document.querySelector('#showreel-count').textContent === '02 / 05', null, { timeout: 9000 });
  await page.locator('#guestbook').evaluate(el => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await page.waitForFunction(() => document.querySelector('.showreel').classList.contains('is-waiting'));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForTimeout(100);
  assert.equal(await page.locator('.showreel-timeline button.is-active').evaluate(el => getComputedStyle(el, '::before').animationName), 'none', 'reduced motion turns the reel timer off');
  await page.locator('[data-slide="1"]').dispatchEvent('click');
  await page.waitForFunction(() => document.querySelector('#showreel-count').textContent === '02 / 05');
  assert.equal(await page.locator('#showreel .showreel-slide.is-active img').first().evaluate(el => getComputedStyle(el).filter), 'none', 'touch navigation keeps the artwork in colour');
  await page.locator('[data-filter]').nth(1).evaluate(button => button.click());
  assert.equal(await page.locator('#index-list').evaluate(list => list.getAnimations({ subtree: true }).length), 0, 'reduced motion disables filter animation');
  await page.goto(base + '/#/work/FEELD');
  await page.locator('.pd-gallery .pd-gallery-open').first().click();
  await page.waitForFunction(() => document.querySelector('#gallery-viewer-image').naturalWidth > 0);
  await page.locator('#gallery-viewer-image').evaluate(img => img.decode());
  if (process.env.GALLERY_SCREENSHOT_DIR) {
    await page.screenshot({ path: resolve(process.env.GALLERY_SCREENSHOT_DIR, 'project-gallery-viewer-mobile.png') });
  }
  await page.evaluate(() => {
    const stage = document.querySelector('.gallery-viewer-stage');
    const point = x => new Touch({ identifier: 1, target: stage, clientX: x, clientY: 300 });
    stage.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, touches: [point(300)] }));
    stage.dispatchEvent(new TouchEvent('touchend', { bubbles: true, changedTouches: [point(180)] }));
  });
  assert.equal(await page.locator('#gallery-viewer-count').textContent(), '02 / 15', 'mobile swipe moves to the next image');
  await page.keyboard.press('Escape');
  assert.deepEqual(errors, []);
  console.log('PASS: KO/EN, project pages and metadata, intercepted FormSubmit POST, file validation, filters, image gallery, mobile layout, reduced motion; no runtime or CSP errors.');
} finally { await browser?.close(); server.close(); }
