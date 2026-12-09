// Every step fits on one screen and fills it, as in the CM course (the stage takes the window's width and height): at 1366×768, 1920×1080 and 1280×720, each day's Objectives page
// ends with its Start bar inside the window, and every step of the day (the Training Agenda, each module, Day complete)
// ends with its Previous / Next bar inside the window. Each day's Practice Lab page (its own page, off the deck) shows the
// activity list, the Legal Desk's first task and the Live Shift's first event with no scrolling, on the page or in a pane.
// The trainee's Scorecard fits the window too, one day at a time on its Day tabs. The deck and video frames are stubbed.
// Usage: node .github/scripts/fit.cjs http://localhost:8787/   (server.mjs with PORTAL_SSO_SECRET=ci-portal)
const { chromium } = require('playwright');
const crypto = require('node:crypto');

const BASE = process.argv[2] || 'http://localhost:8787/';
const b64u = (b) => Buffer.from(b).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const ticket = (t) => { const p = b64u(JSON.stringify(t)); return `${p}.${b64u(crypto.createHmac('sha256', 'portal-sso:ci-portal').update(p).digest())}`; };
const bottom = (p, sel) => p.evaluate((s) => document.querySelector(s).getBoundingClientRect().bottom, sel);

(async () => {
  const browser = await chromium.launch();
  const fail = [];
  for (const vp of [{ width: 1366, height: 768 }, { width: 1440, height: 900 }, { width: 1920, height: 1080 }, { width: 1280, height: 720 }]) {
    const p = await browser.newPage({ viewport: vp });
    await p.route(/canva\.com|drive\.google\.com|fonts\.(googleapis|gstatic)\.com/, (r) => r.fulfill({ status: 200, contentType: 'text/html', body: 'stub' }));
    await p.goto(BASE + '?ticket=' + encodeURIComponent(ticket({ first: 'Fit', last: 'Check' + vp.width, b: 'B100926', exp: Date.now() + 300000 })));
    await p.waitForSelector('.day-card');
    // the LSH Academy dashboard: all four tiers on one screen, every card whole
    const dash = await p.evaluate(() => ({ doc: document.documentElement.scrollHeight, cut: [...document.querySelectorAll('.ax-card')].filter((c) => c.scrollHeight > c.clientHeight + 1).length }));
    if (dash.doc > vp.height + 1) fail.push(`${vp.width}×${vp.height} Dashboard: the page scrolls (${dash.doc}px)`);
    if (dash.cut) fail.push(`${vp.width}×${vp.height} Dashboard: ${dash.cut} card(s) cut off`);
    // 📌 Setting of Training Expectations and Company Policies: every slide on one screen
    await p.click('.ax-ucard >> nth=0 >> .ax-start');
    await p.waitForSelector('.or-slide');
    for (let k = 0; ; k++) {
      const o = await p.evaluate(() => { const b = document.querySelector('.or-body'); return { doc: document.documentElement.scrollHeight, over: b.scrollHeight - b.clientHeight }; });
      if (o.doc > vp.height + 1 || o.over > 1) fail.push(`${vp.width}×${vp.height} Orientation slide ${k + 1}: it scrolls (${o.doc}px, ${o.over}px over)`);
      if (!(await p.locator('.next-btn:has-text("Next")').count())) break;
      await p.click('.next-btn');
    }
    await p.click('.nav button:has-text("Dashboard")');
    await p.waitForSelector('.day-card');
    for (const n of await p.$$eval('.day-card', (els) => els.map((e) => e.id.replace('day-', '')))) {
      await p.click(`#day-${n} .module-start-btn`);
      await p.waitForSelector('.obj-list');
      if ((await bottom(p, '.stage-bar')) > vp.height) fail.push(`${vp.width}×${vp.height} Day ${n} Objectives: the Start bar is below the window`);
      await p.click('.stage-bar .btn-primary');
      await p.waitForSelector('.stage');
      const total = Number((await p.textContent('.step-count')).match(/of (\d+)/)[1]);
      for (let i = 1; i <= total; i++) {
        if ((await bottom(p, '.player-bar')) > vp.height) fail.push(`${vp.width}×${vp.height} Day ${n} step ${i}: the Previous / Next bar is below the window`);
        const fillW = await p.evaluate(() => document.querySelector('.stage').getBoundingClientRect().width / window.innerWidth);
        const gap = vp.height - (await bottom(p, '.player-bar'));
        if (fillW < 0.7) fail.push(`${vp.width}×${vp.height} Day ${n} step ${i}: the stage is only ${Math.round(fillW * 100)}% of the window's width`);
        if (gap > 70) fail.push(`${vp.width}×${vp.height} Day ${n} step ${i}: ${Math.round(gap)}px left empty under the player (it should fill the window)`);
        if (i < total) await p.click('.next-btn');
      }
      await p.click('.nav button:has-text("Dashboard")');
      await p.waitForSelector('.day-card');
      await p.click(`#day-${n} .dc-foot`);
      await p.waitForSelector('.lab-page');
      const over = async (tag) => {
        await p.waitForTimeout(250);
        const o = await p.evaluate(() => {
          const r = [];
          document.querySelectorAll('.lab-acts,.bd-win-b,.bd-task-b,.bd-intro-b,.bd-feed').forEach((e) => { if (e.scrollHeight > e.clientHeight + 1) r.push(e.className.split(' ')[0]); });
          if (document.documentElement.scrollHeight > innerHeight + 1) r.push('the page');
          return r;
        });
        if (o.length) fail.push(`${vp.width}×${vp.height} Day ${n} Practice Lab ${tag}: ${o.join(', ')} scrolls`);
      };
      await over('activity list');
      for (const a of [0, (await p.$$('.lab-act')).length - 1]) {
        await p.click(`.lab-act >> nth=${a}`);
        await p.waitForSelector('.bd-login .btn-primary');
        await p.click('.bd-login .btn-primary');
        await p.waitForSelector('.bd-q');
        await over(a ? 'Live Shift' : 'activity 1');
      }
      await p.click('.nav button:has-text("Dashboard")');
      await p.waitForSelector('.day-card');
    }
    // the trainee's own Scorecard: Day tabs, and the whole page within the window (js/bl-onescreen.js)
    await p.click('.ax-tile:has-text("Batch Sheet")');   // the dashboard's 📋 Batch Sheet tile
    await p.waitForSelector('.lsc-mine .bl-sc-tabs');
    await p.waitForTimeout(300);
    const sc = await p.evaluate(() => ({ doc: document.documentElement.scrollHeight, over: (() => { const g = document.querySelector('.lsc-mine'); return g.scrollHeight - g.clientHeight; })(), days: document.querySelectorAll('.lsc-mine tr.lsc-day:not(.bl-sc-hide)').length }));
    if (sc.doc > vp.height + 1 || sc.over > 1) fail.push(`${vp.width}×${vp.height} Scorecard: the page scrolls (${sc.doc}px, ${sc.over}px over)`);
    if (sc.days !== 1) fail.push(`${vp.width}×${vp.height} Scorecard: ${sc.days} day rows show at once (the Day tabs show one)`);
    await p.click('.bl-sc-tab >> nth=2');
    await p.waitForTimeout(200);
    if (!/Day 3/.test(await p.textContent('.lsc-mine tr.lsc-day:not(.bl-sc-hide)'))) fail.push(`${vp.width}×${vp.height} Scorecard: the Day 3 tab doesn't show Day 3`);
    await p.close();
  }
  await browser.close();
  if (fail.length) { console.error(fail.join('\n')); process.exit(1); }
  console.log('OK: every step fits on one screen.');
})().catch((e) => { console.error(e); process.exit(1); });
