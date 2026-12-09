/* ============================================================
   🎓 LSH Academy: the locked UI architecture (the Legal VA Foundational Track's), for the Business Law course.

   The views themselves are drawn by the page (index.html: topbar, viewDashboard, viewPlayer, agendaHtml), the Practice
   Lab (js/bl-lab.js) and the Legal Desk (js/bl-desk.js); this file adds what they call on:
     • the top bar's ✍️ Knowledge Check (each day's check, with the trainee's best) and 🔓 Open Lessons (every day's
       lesson, check, lab and handouts, one click away), and a trainer's 👁 Switch View (the course as a trainee sees it);
     • 📌 Setting of Training Expectations and Company Policies: a slide lesson of its own (the LSH company policies, as
       the Foundational Track's orientation teaches them). It is always open and is not one of the course's days: it
       isn't counted in "Lessons finished", the Scorecard or the Portal's progress, and it saves nothing;
     • the Dashboard's LSH Atlas card (topic pills by day, and Open ↗), and the Practice Lab brief's 💡 Tips and 📁 Case Files;
     • the trainer's Batch Sheet: the Scorecards page under that name, with ⟳ Update all scores and a colour-graded
       🏆 Weekly Ranking under the scores.
   Nothing here changes a route, a storage key, a score or what the Worker keeps.
   ============================================================ */
(function(){
"use strict";
const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const S = () => window.state || {};
const DAYS = () => (window.LN_COURSE || {}).days || [];
const ATLAS = "https://lsh-knowledge-base.legalsupporthelp.workers.dev/";
const isKc = (m) => !!m && m.kind === "practice" && /knowledge check/i.test(m.title || "");
const kcOf = (d) => d.modules.find(isKc);
const best = (id) => { const p = ((S().progress || {}).practice || {})[id]; return p && typeof p.best === "number" ? p.best : null; };

/* ---------- ✍️ Knowledge Check and 🔓 Open Lessons ---------- */
function onKc(){
  const st = S(); if(st.view !== "player") return false;
  const d = window.dayByNum(st.dayNum), s = d && window.stepsOf(d)[st.step || 0];
  return !!(s && s.type === "module" && isKc(s.module));
}
function kcPicker(){
  const st = S(), pass = (window.CSScore || {}).PASS || 80;
  const rows = DAYS().map((d) => { const m = kcOf(d); if(!m) return "";
    const b = st.isAdmin ? null : best(m.id);
    const mark = st.isAdmin ? `<span class="bla-tag">${(window.CS_PRACTICE[m.sim] && window.CSPractice ? window.CSPractice.steps(window.CS_PRACTICE[m.sim]).length : 20)} questions</span>`
      : b == null ? `<span class="bla-tag">Not taken</span>` : `<span class="bla-tag ${b >= pass ? "bla-ok" : "bla-bad"}">Best ${b}%</span>`;
    return `<li><button type="button" onclick="closeOverlay();openModule(${d.day},'${m.id}')"><b>Day ${d.day} · ${E(d.title)}</b>${mark}<span class="bla-go">Open →</span></button></li>`; }).join("");
  window.overlay(`<div class="mh-day">✍️ Knowledge Checks · ${pass}% to pass</div><div class="mh-title">Pick a day's Knowledge Check</div>`,
    `<ol class="topic-list bla-list">${rows}</ol>${st.isAdmin && !st.adminPreview ? `<p class="bla-note">Every trainee's scores: <button type="button" class="btn btn-sm btn-ghost" onclick="closeOverlay();CSScore.openAdmin()">📋 Batch Sheet →</button></p>` : ""}`);
}
function lessons(){
  const st = S();
  const rows = DAYS().map((d) => {
    const deck = d.modules.find((m) => m.kind === "slides"), kc = kcOf(d), files = d.modules.find((m) => m.kind === "files");
    const lab = window.BLLab && d.modules.find((m) => window.BLLab.isLab(m));
    const status = st.isAdmin ? "" : window.dayStatus(d) === "done" ? `<span class="bla-tag bla-ok">✓ Completed</span>` : window.dayStatus(d) === "open" ? `<span class="bla-tag bla-mid">In progress</span>` : `<span class="bla-tag">Not started</span>`;
    const b = (label, js) => `<button type="button" class="btn btn-sm btn-ghost" onclick="closeOverlay();${js}">${label}</button>`;
    return `<li class="bla-day"><div class="bla-dh"><b>Day ${d.day} · ${E(d.title)}</b>${status}</div><div class="bla-btns">
      ${b("📋 Objectives", `goto('day',${d.day})`)}${deck ? b("📚 Lesson", `openModule(${d.day},'${deck.id}')`) : ""}${kc ? b("✍️ Check", `openModule(${d.day},'${kc.id}')`) : ""}${lab ? b("🧪 Practice Lab", `BLLab.open(${d.day})`) : ""}${files ? b("📄 Handouts", `openModule(${d.day},'${files.id}')`) : ""}</div></li>`;
  }).join("");
  window.overlay(`<div class="mh-day">🔓 Open Lessons · every day is open</div><div class="mh-title">${E((window.LN_COURSE || {}).track || "Lessons")}</div>`,
    `<ol class="topic-list bla-list bla-lessons"><li class="bla-day"><div class="bla-dh"><b>📌 Setting of Training Expectations and Company Policies</b><span class="bla-tag">Always open</span></div><div class="bla-btns"><button type="button" class="btn btn-sm btn-ghost" onclick="closeOverlay();BLA.orient()">▶ Start</button></div></li>${rows}</ol>`);
}
function switchView(){ const st = S(); if(!st.isAdmin) return; st.adminPreview = !st.adminPreview; window.toast(st.adminPreview ? "👁 Trainee view: the course as a new trainee sees it. Switch View again to go back." : "Back to the trainer's view."); window.goto("dashboard"); }

/* ---------- 📚 LSH Atlas ---------- */
const ATLAS_PILLS = [["Entities", 1], ["IP & Governance", 2], ["Contracts", 3], ["Bankruptcy", 3], ["Litigation & Compliance", 4], ["Legal Tech", 5]];
function atlasPills(){
  return ATLAS_PILLS.filter(([, n]) => window.dayByNum(n)).map(([t, n], k) => `<button type="button" class="ax-pill ax-c${k}" onclick="showTopics(${n})" title="Day ${n}: ${E(window.dayByNum(n).title)}">${E(t)}</button>`).join("");
}

/* ---------- 🧪 the Practice Lab brief: 💡 Tips and 📁 Case Files ---------- */
function tips(live){
  const t = live
    ? ["Read every shift rule before you start: the events test them.", "Make the call first, then write the reply. The reply's key points are graded, so name the deadline, the document and the next step.", "Each event is on its own clock. A good answer in time beats a perfect one late.", "Anything that needs legal judgment goes to the attorney: flag it, never answer it."]
    : ["Open every exhibit in the desk's apps before the first task: the answers are in the file.", "Watch the dates. Count court days and business days the way the lesson taught, and check the deadline against the calendar.", "You gather information, draft and organize; the attorney gives legal advice. Log a client's legal question for the attorney.", "Your best run counts. Read the feedback after each task, then run the activity again to lift your score."];
  window.overlay(`<div class="mh-day">💡 Tips · ${live ? "the Live Shift" : "a skill activity"}</div><div class="mh-title">Before you sign in</div>`,
    `<ol class="bla-tips">${t.map((x) => `<li>${E(x)}</li>`).join("")}</ol>`);
}
function caseFiles(id){
  const m = window.moduleById(id), sim = m && (window.CS_PRACTICE || {})[m.sim], sc = sim && sim.scenarios[0];
  if(!sc) return;
  window.overlay(`<div class="mh-day">📁 Case Files · ${E(String(sim.desk.client || "").split(/[,(]/)[0])}</div><div class="mh-title">${E(sc.title)}</div>`,
    (sc.exhibits || []).map((x) => `<section class="bla-ex"><h4>📎 ${E(x.label)}</h4><pre>${E(x.content)}</pre></section>`).join("") || "<p>This activity has no exhibits.</p>");
}

/* ---------- 📌 Setting of Training Expectations and Company Policies ----------
   The LSH company policies every trainee follows, as the Foundational Track's orientation sets them. Each slide: a centred,
   big and bold headline, a visual (an inline SVG or a row of cards), and a 💡 key takeaway. */
const ic = (e) => `<span class="or-ic" aria-hidden="true">${e}</span>`;
const cards = (list) => `<div class="or-cards">${list.map(([e, h, p]) => `<div class="or-card">${ic(e)}<b>${E(h)}</b><span>${E(p)}</span></div>`).join("")}</div>`;
const flow = (list) => `<div class="or-flow">${list.map(([e, h, p], k) => `${k ? `<span class="or-arrow" aria-hidden="true">➜</span>` : ""}<div class="or-step" style="animation-delay:${k * 0.12}s">${ic(e)}<b>${E(h)}</b><span>${E(p)}</span></div>`).join("")}</div>`;
function shiftSvg(){
  return `<svg class="or-svg" viewBox="0 0 760 150" role="img" aria-label="Your shift: log in up to 10 minutes early, one hour of breaks in total, and your work finished before the end of the shift">
    <rect x="20" y="58" width="720" height="34" rx="17" fill="#1E293B"/>
    <rect x="20" y="58" width="60" height="34" rx="17" fill="#F59E0B"/><text x="50" y="80" text-anchor="middle" class="or-t-d">-10 min</text>
    <rect x="300" y="58" width="70" height="34" fill="#10B981"/><rect x="520" y="58" width="50" height="34" fill="#10B981"/>
    <text x="335" y="80" text-anchor="middle" class="or-t-w">break</text><text x="545" y="80" text-anchor="middle" class="or-t-w">break</text>
    <text x="50" y="40" text-anchor="middle" class="or-t">Log in early</text><text x="440" y="40" text-anchor="middle" class="or-t">Breaks: 1 hour in total</text><text x="700" y="40" text-anchor="middle" class="or-t">Shift ends</text>
    <path d="M80 112h640" stroke="#CBD5E1" stroke-width="3" stroke-dasharray="6 6" class="or-dash"/><text x="400" y="138" text-anchor="middle" class="or-t-s">Every deliverable finished inside the shift</text></svg>`;
}
function chatSvg(){
  const row = (y, who, text, me) => `<g transform="translate(${me ? 300 : 40},${y})"><rect width="420" height="40" rx="12" fill="${me ? "#F59E0B" : "#1E293B"}"/><text x="16" y="26" class="${me ? "or-t-d" : "or-t-w"}"><tspan font-weight="800">${E(who)}</tspan>  ${E(text)}</text></g>`;
  return `<svg class="or-svg" viewBox="0 0 760 200" role="img" aria-label="Posting your status in the team chat: in, brb - lunch, out">
    ${row(10, "You · 8:52", "in", true)}${row(60, "Trainer · 8:53", "👍 Good morning!", false)}${row(110, "You · 12:30", "brb - lunch", true)}${row(160, "You · 5:00", "out", true)}</svg>`;
}
function timerSvg(){
  return `<svg class="or-svg or-svg-s" viewBox="0 0 220 220" role="img" aria-label="Reply within 5 minutes"><circle cx="110" cy="118" r="86" fill="#fff" stroke="#1E293B" stroke-width="10"/>
    <circle cx="110" cy="118" r="86" fill="none" stroke="#F59E0B" stroke-width="10" stroke-dasharray="540" stroke-dashoffset="450" transform="rotate(-90 110 118)" class="or-sweep"/>
    <rect x="96" y="12" width="28" height="18" rx="4" fill="#1E293B"/><text x="110" y="132" text-anchor="middle" class="or-big">5:00</text></svg>`;
}
const ORIENT = [
  { h: "Welcome to LSH!", sub: "The Business Law Track: five days, one way of working", v: () => flow([["📌", "Policies", "How we work, today"], ["📚", "Lessons", "Five days of business law"], ["✍️", "Checks", "A Knowledge Check a day"], ["🧪", "Practice Lab", "Live client files"], ["🎓", "Certified", "80% on every day"]]),
    take: "Training is a simulation of client work: from today, your trainers are your first clients." },
  { h: "Hubstaff: Track Every Minute", sub: "Your time is your timesheet", v: () => flow([["⏱", "Start the timer", "On your training project"], ["✅", "Pick today's To-Do", "Named exactly as given"], ["📝", "Add work notes", "What you're working on"], ["📨", "Lost hours?", "Send a Manual Time Adjustment Request, with screenshots"]]),
    take: "Track only on today's To-Do, and add a note for what you work on. Untracked work can't be counted." },
  { h: "Your Shift and Your Breaks", sub: "Manage your time: it is part of the training", v: shiftSvg,
    take: "One hour of breaks in total, never more. Log in up to 10 minutes early, and finish your deliverables inside your shift." },
  { h: "Auxes: Report Your Status", sub: "Every change of status, posted when it happens", v: chatSvg,
    take: "Post in, brb - lunch and out (or brb - power outage / internet outage) in the channels your trainer gives you, at the moment it happens." },
  { h: "Camera On, in Every Meeting", sub: "How you show up is how a client sees you", v: () => cards([["🙂", "Demeanor", "At your desk and ready when the meeting starts, attentive, muted when not speaking"], ["👔", "Outfit", "Business casual: a collared shirt, a blouse or a plain, neat top"], ["🖼", "Framing", "Camera at eye level, light in front of you, your LSH backdrop"]]),
    take: "Cameras on, always: it also shows your trainers your connection is steady." },
  { h: "Discord: Reply Within 5 Minutes", sub: "Responsiveness is a VA's first skill", v: () => `<div class="or-row">${timerSvg()}${cards([["🔔", "Notifications on", "You're at your desk for your shift, so you never miss a message"], ["✅", "Acknowledge", "Reply, or react with an emoji, to every instruction in your channel"], ["📅", "Meetings are posted", "Every discussion is sent on its day: no need to ask"]])}</div>`,
    take: "Reply within 5 minutes, and acknowledge every instruction so your trainer knows it was received." },
  { h: "Your Daily Deliverables", sub: "Before the end of every shift", v: () => flow([["📋", "Daily Task Tracker", "Every open task gets today's note, in full sentences"], ["📧", "EOD email", "Subject: Daily Report mm/dd/yy"], ["✔️", "What it holds", "Tasks completed · 3 learnings, 2+ sentences each · queue for tomorrow"]]),
    take: "Your tracker holds the detail, your EOD the summary: both, every day, before your shift ends." },
  { h: "What Training Is", sub: "Hard on purpose, and you can overcome it", v: () => cards([["💪", "Challenging", "It prepares you for real client work in a law firm"], ["🤝", "Your first clients", "Your trainers see how you handle pressure, time and quality"], ["🔄", "Unlearn", "Keep an open mind: we are building new skills"], ["👔", "Professional", "Treat every task as client work"]]),
    take: "Not everything is laid out for you: adapting, staying composed and asking good questions is part of what is tested." },
  { h: "Your Work and the Use of AI", sub: "A tool, never a replacement", v: () => cards([["📛", "Naming conventions", "Name To-Dos, screenshots and files exactly as given"], ["🤖", "Your own drafting", "Don't let AI draft your work. Use it for grammar and spelling only"], ["🔒", "Client information", "Privileged and confidential: never paste it into an AI tool"], ["⚖️", "Your judgment", "AI never replaces your understanding or your responsibility"]]),
    take: "Never paste client, case or company information into an unauthorized AI tool." },
  { h: "Free Upskill Training", sub: "After your shift", v: () => cards([["🌱", "Encouraged", "Unpaid and not mandatory, but everyone is encouraged to attend"], ["🕔", "Not tracked", "Don't track your time for these sessions"], ["🙋", "Missed one?", "Ask your trainer what was covered and catch up on your own time"]]),
    take: "You're ready. Next: 🧰 Know Your Tools, then Day 1." }
];
function orient(){ const st = S(); st.orientAt = 0; window.goto("orient"); }
function orientGo(k){ const st = S(); st.orientAt = Math.max(0, Math.min(ORIENT.length - 1, k)); window.render(); window.scrollTo(0, 0); }
function orientMap(){
  window.overlay(`<div class="mh-day">📌 ${ORIENT.length} slides</div><div class="mh-title">Setting of Training Expectations and Company Policies</div>`,
    `<ol class="topic-list map-list">${ORIENT.map((x, k) => `<li><button class="${k === (S().orientAt || 0) ? "on" : ""}" onclick="closeOverlay();BLA.orientGo(${k})"><b>${E(x.h)}</b></button></li>`).join("")}</ol>`);
}
function orientView(){
  const k = Math.max(0, Math.min(ORIENT.length - 1, S().orientAt || 0)), x = ORIENT[k], nx = ORIENT[k + 1];
  const pct = Math.round((k + 1) / ORIENT.length * 100);
  const dots = ORIENT.map((y, j) => `<button type="button" class="ax-dot${j === k ? " on" : j < k ? " done" : ""}" onclick="BLA.orientGo(${j})" title="${E(y.h)}" aria-label="${E(y.h)}"></button>`).join("");
  return `<div class="player or-player"><div class="player-main">
    <section class="stage stage-orient">
      <h1 class="stage-title">Setting of Training Expectations and <span class="ax-gold">Company Policies</span></h1>
      <div class="ax-prog" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
      <div class="stage-banner">Orientation · Slide ${k + 1} of ${ORIENT.length}</div>
      <div class="stage-body or-body"><div class="or-slide" key="${k}">
        <h2 class="or-h">${E(x.h)}</h2><p class="or-sub">${E(x.sub)}</p>
        <div class="or-visual">${x.v()}</div>
        <div class="ax-take or-take"><b>💡 Key takeaway</b><span>${E(x.take)}</span></div>
      </div></div>
    </section>
    <div class="player-bar">
      <div class="ax-left"><button class="btn btn-ghost" ${k === 0 ? "disabled" : ""} onclick="BLA.orientGo(${k - 1})">← Previous</button>
        <button class="btn btn-orange" onclick="BLA.orientMap()">🗺 Map</button><div class="ax-dots" role="group" aria-label="Slides">${dots}</div></div>
      <div class="ax-right"><span class="ax-nextup"><b>Next up</b><span>${E(nx ? nx.h : "🧰 Know Your Tools")}</span></span>
        ${nx ? `<button class="btn btn-primary next-btn" onclick="BLA.orientGo(${k + 1})">Next →</button>` : `<button class="btn btn-primary next-btn" onclick="BLA.knowTools()">Finish →</button>`}</div>
    </div></div></div>`;
}
function knowTools(){
  const d = DAYS().find((x) => x.modules.some((m) => m.kind === "tools")), m = d && d.modules.find((x) => x.kind === "tools");
  if(m) window.openModule(d.day, m.id); else window.goto("dashboard");
}
document.addEventListener("keydown", (e) => {
  if(S().view !== "orient" || document.getElementById("overlay") || /INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || "")) return;
  if(e.key === "ArrowRight"){ e.preventDefault(); orientGo((S().orientAt || 0) + 1); }
  if(e.key === "ArrowLeft"){ e.preventDefault(); orientGo((S().orientAt || 0) - 1); }
});

/* ---------- the page's render, for 📌 the orientation ---------- */
const _render = window.render;
window.render = function(){
  const st = S();
  if(st.view === "orient" && (st.isAdmin || st.traineeId)){
    const app = document.getElementById("app"); if(!app) return;
    app.innerHTML = window.topbar() + `<main class="main-player main-orient">${orientView()}</main>` + window.footer();
    fitOrient();
    return;
  }
  return _render.apply(this, arguments);
};
// the slide fits the stage: scaled down (to 60% at the least) rather than scrolled
function fitOrient(){
  const body = document.querySelector(".or-body"), sl = body && body.firstElementChild; if(!sl) return;
  sl.style.zoom = 1;
  if(innerWidth < 1001 || innerHeight < 480) return;
  for(let z = 1; z > 0.6 && body.scrollHeight > body.clientHeight + 1; z -= 0.04) sl.style.zoom = z.toFixed(2);
}
addEventListener("resize", () => { if(S().view === "orient") fitOrient(); });

/* ---------- 📋 the trainer's Batch Sheet: the Scorecards page under that name, with ⟳ Update all scores and the 🏆 Weekly Ranking ---------- */
function rankingHtml(){
  const L = window.LSHScorecard; if(!L || !L.rows().length) return "";
  const pass = (window.CSScore || {}).PASS || 80, rows = L.shown();
  const tier = (v) => typeof v !== "number" ? "none" : v >= 90 ? "top" : v >= pass ? "ok" : v >= pass - 15 ? "mid" : "bad";
  const body = rows.map((r, k) => { const days = r.c.days || [];
    return `<tr><td class="bla-rk">${typeof r.c.overall === "number" ? k + 1 : "—"}</td><td class="bla-rn">${E(r.name)}</td><td>${E(r.batch || "")}</td>
      ${days.map((d) => `<td class="bla-v bla-${tier(d.score)}">${typeof d.score === "number" ? d.score + "%" : "—"}</td>`).join("")}
      <td class="bla-v bla-${tier(r.c.overall)}"><b>${typeof r.c.overall === "number" ? r.c.overall + "%" : "—"}</b></td></tr>`; }).join("");
  const head = (rows[0] && rows[0].c.days || []).map((d) => `<th>Day ${E(d.n != null ? d.n : d.day)}</th>`).join("");
  return `<section class="lsc-sec bla-rank" id="bla-rank"><h3>🏆 Weekly Ranking <span>ranked by Overall · ${pass}% passes</span></h3>
    <div class="lsc-wrap"><table class="lsc-t bla-rt"><thead><tr><th>Rank</th><th class="bla-rn">Trainee</th><th>Batch</th>${head}<th>Overall</th></tr></thead><tbody>${body}</tbody></table></div>
    <p class="lsc-key"><span class="bla-v bla-top">90+</span> top · <span class="bla-v bla-ok">${pass}+</span> passing · <span class="bla-v bla-mid">${pass - 15}–${pass - 1}</span> close · <span class="bla-v bla-bad">below ${pass - 15}</span> needs attention</p></section>`;
}
function batchSheet(html){
  if(!/lsc-admin/.test(html) || /id="bla-rank"|class="bla-upd"/.test(html)) return html;   // once, however many wrappers it passes through
  html = html.replace(/🏅 Scorecards<\/h2>/, "📋 Batch Sheet</h2>")
    .replace(/(<button type="button" onclick="LSHScorecard\.refresh\(\)">↻ Refresh<\/button>)/, `$1<button type="button" class="bla-upd" onclick="LSHScorecard.refresh();toast('Updating every trainee\\'s scores…')">⟳ Update all scores</button>`);
  const at = html.indexOf('<section class="lsc-sec lsc-card"');
  const rank = rankingHtml();
  return at < 0 ? html.replace(/<\/div>\s*$/, rank + "</div>") : html.slice(0, at) + rank + html.slice(at);
}
function wrapScore(){
  const C = window.CSScore; if(!C || C._bla) return;
  const a = C.adminView, s = C.adminSection;
  C.adminView = function(){ return batchSheet(a.apply(this, arguments)); };
  C.adminSection = function(){ return batchSheet(s.apply(this, arguments)); };
  C._bla = true;
}
wrapScore();
if(window.LSHScorecard && !window.LSHScorecard._bla){
  const L = window.LSHScorecard, h = L.adminHtml;
  L.adminHtml = function(){ return batchSheet(h.apply(this, arguments)); }; L._bla = true;
}

window.BLA = { ATLAS, onKc, kcPicker, lessons, switchView, atlasPills, tips, caseFiles, orient, orientGo, orientMap, knowTools };
if(S().view === "dashboard" && typeof window.render === "function") window.render();
})();
