/* ============================================================
   🎓 LSH Academy: the locked UI architecture (the Legal VA Foundational Track's), for the Business Law course.

   The views themselves are drawn by the page (index.html: topbar, viewDashboard, viewPlayer, agendaHtml), the Practice
   Lab (js/bl-lab.js) and the Legal Desk (js/bl-desk.js); this file adds what they call on:
     • the top bar's ✍️ Knowledge Check (each day's check, with the trainee's best) and 🔓 Open Lessons (every day's
       lesson, check, lab and handouts, one click away), and a trainer's 👁 Switch View (the course as a trainee sees it);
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
    `<ol class="topic-list bla-list bla-lessons">${rows}</ol>`);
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

/* ---------- 🧰 Know Your Tools ---------- */
function knowTools(){
  const d = DAYS().find((x) => x.modules.some((m) => m.kind === "tools")), m = d && d.modules.find((x) => x.kind === "tools");
  if(m) window.openModule(d.day, m.id); else window.goto("dashboard");
}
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

window.BLA = { ATLAS, onKc, kcPicker, lessons, switchView, atlasPills, tips, caseFiles, knowTools };
if(S().view === "dashboard" && typeof window.render === "function") window.render();
})();
