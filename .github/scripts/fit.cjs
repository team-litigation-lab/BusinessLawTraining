// Every step fits on one screen and fills it, as in the CM course (the stage takes the window's width and height): at 1366×768, 1920×1080 and 1280×720, each day's Objectives page
// ends with its Start bar inside the window, and every step of the day (the Training Agenda, each module, Day complete)
// ends with its Previous / Next bar inside the window. Each day's Practice Lab page (its own page, off the deck) shows the
// activity list, the Legal Desk's first task and the Live Shift's first event with no scrolling, on the page or in a pane.
// The trainee's Scorecard fits the window too, one day at a time on its Day tabs. The deck and video frames are stubbed.
// Usage: node .github/scripts/fit.cjs http://localhost:8787/ [width] [day]   (one width and one day, to run parts side by side; server.mjs with PORTAL_SSO_SECRET=ci-portal)
const { chromium } = require('playwright');
const crypto = require('node:crypto');

const BASE = process.argv[2] || 'http://localhost:8787/';
const b64u = (b) => Buffer.from(b).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const ticket = (t) => { const p = b64u(JSON.stringify(t)); return `${p}.${b64u(crypto.createHmac('sha256', 'portal-sso:ci-portal').update(p).digest())}`; };
const bottom = (p, sel) => p.evaluate((s) => document.querySelector(s).getBoundingClientRect().bottom, sel);

(async () => {
  const browser = await chromium.launch();
  const fail = [];
  for (const vp of [{ width: 1366, height: 768 }, { width: 1440, height: 900 }, { width: 1920, height: 1080 }, { width: 1280, height: 720 }].filter((v) => !process.argv[3] || +process.argv[3] === v.width)) {
    const p = await browser.newPage({ viewport: vp });
    await p.route(/canva\.com|drive\.google\.com|fonts\.(googleapis|gstatic)\.com/, (r) => r.fulfill({ status: 200, contentType: 'text/html', body: 'stub' }));
    await p.goto(BASE + '?ticket=' + encodeURIComponent(ticket({ first: 'Fit', last: 'Check' + vp.width, b: 'B100926', exp: Date.now() + 300000 })));
    await p.waitForSelector('.day-card');
    // the LSH Academy dashboard: all four tiers on one screen, every card whole
    const dash = await p.evaluate(() => ({ doc: document.documentElement.scrollHeight, cut: [...document.querySelectorAll('.ax-card')].filter((c) => c.scrollHeight > c.clientHeight + 1).length }));
    if (dash.doc > vp.height + 1) fail.push(`${vp.width}×${vp.height} Dashboard: the page scrolls (${dash.doc}px)`);
    if (dash.cut) fail.push(`${vp.width}×${vp.height} Dashboard: ${dash.cut} card(s) cut off`);
    for (const n of await p.$$eval('.day-card', (els) => els.map((e) => e.id.replace('day-', '')))) {
      if (process.argv[4] && process.argv[4] !== n) continue;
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
        // a step that isn't a slide (🧰 Know Your Tools, the Knowledge Check, Day Complete) shows whole in its box, once it has been fitted
        const slide = await p.evaluate(() => !!document.querySelector('.stage-body > .frame-box'));
        if (!slide) await p.waitForTimeout(250);
        const cut = slide ? 0 : await p.evaluate(() => { const b = document.querySelector('.stage-body'); return b ? b.scrollHeight - b.clientHeight : 0; });
        if (cut > 1) fail.push(`${vp.width}×${vp.height} Day ${n} step ${i}: ${cut}px of the step is below its box (${(await p.textContent('.step-count')).trim()})`);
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
          document.querySelectorAll('.lab-acts,.bd-move,.bd-intro-b,.lab-col').forEach((e) => { if (e.scrollHeight > e.clientHeight + 1) r.push(e.className.split(' ')[0]); });
          if (document.documentElement.scrollHeight > innerHeight + 1) r.push('the page');
          return r;
        });
        if (o.length) fail.push(`${vp.width}×${vp.height} Day ${n} Practice Lab ${tag}: ${o.join(', ')} scrolls`);
      };
      await over('activity list');
      for (const a of [0, (await p.$$('.lab-act:not(.lab-fil)')).length - 1]) {
        await p.click(`.lab-act:not(.lab-fil) >> nth=${a}`);
        await p.waitForSelector('.bd-login .btn-primary');
        await p.click('.bd-login .btn-primary');
        await p.waitForSelector('.bd-q');
        await over(a ? 'Live Shift' : 'activity 1');
        if (!a) {   // answered: the feedback and Next fit too
          for (let g = 0; g < 12 && !(await p.$('.bd-q .px-next')); g++) { await p.click('.bd-q .px-opt:not([disabled]) >> nth=0'); await p.waitForTimeout(120); }
          await over('activity 1, task 1 answered');
        }
      }
      // 🗂 the Filing Desk (Day 1): every filing screen, filled in from its answer key and saved, fits with its Next
      for (let f = 0; f < (await p.$$('.lab-act.lab-fil')).length; f++) {
        await p.click(`.lab-act.lab-fil >> nth=${f}`);
        await p.waitForSelector('.bd-login .btn-primary'); await p.click('.bd-login .btn-primary'); await p.waitForSelector('.bd-q');
        for (let g = 0; g < 8 && !(await p.$('.bd-done-btns')); g++) {
          const t = await p.evaluate(() => { const id = document.querySelector('.lab-main .px-box').id.slice(3), st = CSPractice.where(id).step;
            if (st.t !== 'form') return st.t;
            st.fields.forEach((f, i) => { const nm = `px-${id}-f${i}`;
              if (f.kind === 'radio' || f.kind === 'checks') document.querySelectorAll(`input[name="${nm}"]`).forEach((x) => { x.checked = [].concat(f.answer).includes(x.value); });
              else document.getElementById(nm).value = f.answer; });
            CSPractice.checkForm(id); return 'form'; });
          if (t === 'form') await over(`Filing ${f + 1}, a form answered`);
          else if (t === 'order') { while (!(await p.$('.bd-q .px-next'))) await p.click('.bd-q .px-opt >> nth=0'); }
          else await p.click('.bd-q .px-opt:not([disabled]) >> nth=0');
          await p.click('.bd-q .px-next button');
        }
      }
      // (what is open on the desk is a preview, faded at its foot when long: the whole paper is in the Case file)
      if (n === '1') { await p.click('.lab-all'); await p.waitForSelector('.lab-home'); await over('home (every activity)'); }
      await p.click('.nav button:has-text("Dashboard")');
      await p.waitForSelector('.day-card');
    }
    // the trainee's own Scorecard: Day tabs, and the whole page within the window (js/bl-onescreen.js)
    await p.click('.ax-tile:has-text("My Scorecard")');   // the dashboard's 🏅 My Scorecard tile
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
