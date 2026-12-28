/* ============================================================
   🎓 LSH Academy: the locked UI architecture (the Legal VA Foundational Track's), for the Business Law course.

   The views themselves are drawn by the page (index.html: topbar, viewDashboard, viewPlayer, agendaHtml), the Practice
   Lab (js/bl-lab.js) and the Legal Desk (js/bl-desk.js); this file adds what they call on:
     • the top bar's ✍️ Knowledge Check (each day's check, with the trainee's best) and 🔓 Open Lessons (every day's
       lesson, check, lab and handouts, one click away), and a trainer's 👁 Switch View (the course as a trainee sees it);
     • the Dashboard's LSH Atlas card (topic pills by day, and Open ↗), and the Practice Lab brief's 💡 Tips and 📁 Case Files;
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
    `<ol class="topic-list bla-list">${rows}</ol>${st.isAdmin && !st.adminPreview ? `<p class="bla-note">Everyone's scores: <button type="button" class="btn btn-sm btn-ghost" onclick="closeOverlay();CSScore.openAdmin()">🏅 Scorecards →</button></p>` : ""}`);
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
function switchView(){ const st = S(); if(!st.isAdmin) return; st.adminPreview = !st.adminPreview; window.toast(st.adminPreview ? "👁 Staff view: the course as someone new to it sees it. Switch View again to go back." : "Back to the admin's view."); window.goto("dashboard"); }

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
window.BLA = { ATLAS, onKc, kcPicker, lessons, switchView, atlasPills, tips, caseFiles, knowTools };
if(S().view === "dashboard" && typeof window.render === "function") window.render();
})();
