/* ============================================================
   🧪 The Practice Lab: its own page, not a step of the deck (the CM and EA / PA way).

   A day's steps are the lesson deck, the Knowledge Check and the Handouts. Its Practice Lab opens from the Day card's
   🧪 Practice button (and the 🧪 row of the day's Training Agenda) on a page of its own:
     • the day's activities down the left, each with its status (Not started, ✓ Best 85), the ▶ Live Shift last;
     • the chosen activity on the Legal Desk (js/bl-desk.js) beside them, filling the screen with no page scroll;
     • ← Back to the Practice Lab and 🧪 Every activity open its home: every day's activities on one screen.
   Each activity is started, graded and run again on its own: its run is practice["<lab>--a<k>"] {best, last, runs, at}.
   The lab's score is the average of every activity's best (one not run counts 0), saved as practice["<lab>"], the
   record the Scorecard reads (js/cs-scorecard.js), with acts {k: best}. Once every activity is graded, the lab module
   is marked done in dayProgress (the Portal's progress and the Steps line read it).
   A day completes on its steps; the Practice Lab is its own track on the Scorecard.
   🗂 The Filing Desk (scenario.filing, js/bl-filing.js): hands-on filings listed under the day's activities, each
   graded and saved like one (practice["<lab>--a<k>"]), but not part of the lab's score or its completion, so a lab
   already finished stays finished. They come after the Live Shift, so the activities keep their numbers.
   Loaded after the page's own script, which it extends: stepsOf, recordStep, agendaHtml, moduleById, moduleDone,
   openModule and render.
   ============================================================ */
(function(){
const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const SEP = "--a";
const isLab = (m) => !!m && m.kind === "practice" && /-sim$/.test(m.id || "") && !!((window.CS_PRACTICE || {})[m.sim] || {}).desk;
const labOf = (d) => (d && d.modules || []).find(isLab);
const sims = () => window.CS_PRACTICE || {};

/* each activity as a sim of its own: "<sim>--a<k>" */
Object.keys(sims()).forEach((id) => {
  const s = sims()[id];
  if(!s.desk || id.includes(SEP)) return;
  const core = s.scenarios.filter((x) => !x.filing), fil = s.scenarios.filter((x) => x.filing);
  const acts = core.filter((x) => !x.live).length;
  // on the Filing Desk every decision (a choice) is a gate: one wrong call caps the run below a pass (cs-practice.js scoreOf)
  fil.forEach((sc) => sc.steps.forEach((st) => { if(st.t === "choice") st.gate = true; }));
  s.scenarios.forEach((sc, k) => {
    const f = fil.indexOf(sc);
    sims()[id + SEP + k] = { title: sc.title, intro: sc.task, scenarios: [sc],
      desk: Object.assign({}, s.desk, f < 0 ? { act: k, acts, of: core.length, live: !!sc.live, lab: s.title }
        : { act: f, acts: fil.length, of: fil.length, live: false, filing: true, at: k, lab: s.title }) };
  });
});

/* ---------- the page's own functions, extended ---------- */
const _moduleById = window.moduleById;
window.moduleById = function(id){
  const m = _moduleById(id); if(m) return m;
  const k = String(id || "").split(SEP);
  if(k.length === 2){ const b = _moduleById(k[0]); if(b) return Object.assign({}, b, { id, sim: b.sim + SEP + k[1], base: b.id, act: Number(k[1]) }); }
  return undefined;
};
const without = (d) => Object.assign({}, d, { modules: d.modules.filter((m) => !isLab(m)) });
const _stepsOf = window.stepsOf;
window.stepsOf = (d) => _stepsOf(without(d));
const _recordStep = window.recordStep;
window.recordStep = (d, from, to) => _recordStep(without(d), from, to);
const _moduleDone = window.moduleDone;
window.moduleDone = (m, rec) => isLab(m) ? labDone(m, rec) : _moduleDone(m, rec);
const _agendaHtml = window.agendaHtml;
window.agendaHtml = function(d){
  const html = _agendaHtml(without(d)), lab = labOf(d);
  if(!lab) return html;
  const row = `<button type="button" class="ag-row ag-lab" onclick="BLLab.open(${d.day})"><span class="ag-n">🧪</span><span class="ag-t">${E(lab.title)} · on its own page</span><span class="ag-tag">Skill Activity</span></button>`;
  const at = html.lastIndexOf("</button>");
  return at < 0 ? html + row : html.slice(0, at + 9) + row + html.slice(at + 9);
};
const _openModule = window.openModule;
window.openModule = function(day, id){ const m = window.moduleById(id); if(isLab(m)) return BLLab.open(day); return _openModule(day, id); };
const _render = window.render;
window.render = function(){
  const S = window.state;
  if(S && S.view === "lab" && (S.isAdmin || S.traineeId)){
    const app = document.getElementById("app"); if(!app) return;
    const d = S.labDay === 0 ? null : window.dayByNum(S.labDay) || window.LN_COURSE.days[0];
    app.innerHTML = window.topbar() + `<main class="main-player main-lab">${d ? page(d) : home()}</main>` + window.footer();
    if(window.CSPresenter) window.CSPresenter.refresh();
    sizeLab();
    return;
  }
  return _render.apply(this, arguments);
};

/* ---------- the lab's marks ---------- */
const prog = () => ((window.state || {}).progress || {});
const actRec = (lab, k) => ((prog().practice || {})[lab.id + SEP + k]) || null;
const coreKs = (s) => s.scenarios.map((x, k) => k).filter((k) => !s.scenarios[k].filing);   // what the lab's score counts
const filKs = (s) => s.scenarios.map((x, k) => k).filter((k) => s.scenarios[k].filing);
function labDone(m, rec){
  if(rec){ const p = window.dayProg(window.dayByNum(m.day), rec); return !!(p.modules && p.modules[m.id]); }
  const s = sims()[m.sim]; return !!s && coreKs(s).every((k) => actRec(m, k));
}
// the lab's score, from its activities' bests; saved where the Scorecard reads it
function rollUp(lab){
  const S = window.state; if(!S || S.isAdmin || !S.progress) return;
  const s = sims()[lab.sim], ks = coreKs(s), acts = {}; let runs = 0, at = "";
  ks.forEach((k) => { const r = actRec(lab, k); if(r){ acts[k] = r.best; runs += r.runs || 0; if((r.at || "") > at) at = r.at; } });
  if(!runs) return;
  const best = Math.round(ks.reduce((a, k) => a + (acts[k] || 0), 0) / ks.length);
  const px = S.progress.practice = S.progress.practice || {}, was = px[lab.id] || {};
  if(was.best === best && was.runs === runs) return;
  px[lab.id] = { best, last: best, runs, at, sim: lab.sim, acts };
  window.saveProgress();
  const day = window.dayByNum(lab.day);
  if(ks.every((k) => acts[k] != null) && S.trainee){
    const dp = S.trainee.dayProgress = S.trainee.dayProgress || {}, p = Object.assign({}, dp[day.day] || {});
    p.modules = Object.assign({}, p.modules || {}, { [lab.id]: true }); dp[day.day] = p; window.saveTrainee();
  }
}

/* ---------- the page, laid out as the LSH Settlement and Liens labs are ----------
   ① a light breadcrumb bar: ← Back to the Practice Lab · PRACTICE LAB · DAY N · ACTIVITY k OF n · the activity, and
     Return to Day N on the right; ② the day's activities down the left (✓ green when done, the activity on the desk a
     navy pill with a gold number, the rest grey circles; 🧪 Every activity under them); ③ the activity on a flag panel. */
const sel = {};   // day -> the activity on the desk
const statusOf = (r) => !r ? "Not started" : r.best >= 80 ? `✓ Best ${r.best}` : `Best ${r.best} · below 80`;
function crumb(back, parts, right){
  return `<div class="lab-crumb">${back}<span class="lab-kick">${parts}</span>${right || ""}</div>`;
}
// the day's activities down the left, with each one's status and the lab score (drawn again when a run finishes)
function acts(d, lab, k){
  const s = sims()[lab.sim], lp = (prog().practice || {})[lab.id];
  const row = (i, n) => { const x = s.scenarios[i], r = actRec(lab, i);
    return `<button type="button" class="lab-act${i === k ? " on" : ""}${r ? " done" : ""}${x.filing ? " lab-fil" : ""}" onclick="BLLab.pick(${d.day},${i})"${i === k ? ` aria-current="step"` : ""}>
      <span class="lab-n">${r && i !== k ? "✓" : x.live ? "▶" : n}</span><span class="lab-t"><b>${E(x.title)}</b><small class="${r ? (r.best >= 80 ? "lab-ok" : "lab-low") : ""}">${x.live ? "Live Shift · " : ""}${statusOf(r)}</small></span></button>`; };
  const fk = filKs(s), list = coreKs(s).map((i) => row(i, i + 1)).join("")
    + (fk.length ? `<div class="lab-fil-h">🗂 Filing Desk <small>hands-on filings · not in the lab score</small></div>` + fk.map((i, j) => row(i, "F" + (j + 1))).join("") : "");
  return `<nav class="lab-acts" aria-label="Day ${d.day}'s activities"><div class="lab-acts-h">Day ${d.day}'s Activities</div>${list}
        <div class="lab-acts-f"><span class="lab-score">Lab score <b>${lp ? lp.best : "—"}</b>${lp ? "/100" : ""} · pass 80</span>
          <button type="button" class="lab-all" onclick="BLLab.home()">🧪 Every activity</button></div></nav>`;
}
// a run just finished: its status and the lab score show at once (CSPractice draws only the run's own screen)
function refreshActs(){
  const S = window.state; if(!S || S.view !== "lab" || !S.labDay) return;
  const d = window.dayByNum(S.labDay), lab = d && labOf(d), el = document.querySelector(".lab-acts");
  if(!lab || !el || sel[d.day] == null) return;
  const t = document.createElement("div"); t.innerHTML = acts(d, lab, sel[d.day]);
  if(t.firstElementChild.outerHTML !== el.outerHTML){ el.replaceWith(t.firstElementChild); sizeLab(); }
}
function page(d){
  const lab = labOf(d);
  if(!lab) return `<div class="empty">Day ${d.day} has no Practice Lab.</div>`;
  const s = sims()[lab.sim], S = window.state;
  if(sel[d.day] == null){ const k = coreKs(s).find((i) => !actRec(lab, i)); sel[d.day] = k == null ? 0 : k; }
  const k = sel[d.day], vm = window.moduleById(lab.id + SEP + k);
  const nActs = s.scenarios.filter((x) => !x.live && !x.filing).length, fk = filKs(s);
  const cur = s.scenarios[k] || {};
  return `<div class="lab-page">
    ${crumb(`<button class="lab-back" type="button" onclick="BLLab.home()">← Back to the Practice Lab</button>`,
      `Practice Lab · Day ${d.day} · ${cur.live ? "Live Shift" : cur.filing ? `Filing Desk ${fk.indexOf(k) + 1} of ${fk.length}` : `Activity ${k + 1} of ${nActs}`} · <b>${E(cur.title || "")}</b>${S.isAdmin ? " · trainer preview (not saved)" : ""}`,
      `<button class="lab-ret" type="button" onclick="goto('day',${d.day})">Return to Day ${d.day}</button>`)}
    <div class="lab-body">
      ${acts(d, lab, k)}
      <div class="lab-main">${vm ? window.CSPractice.html(vm) : ""}</div>
    </div></div>`;
}
// 🧪 the Practice Lab's home: every day's lab and its activities, each a click from its desk
function home(){
  const S = window.state;
  const cols = window.LN_COURSE.days.filter(labOf).map((d) => {
    const lab = labOf(d), s = sims()[lab.sim], lp = (prog().practice || {})[lab.id];
    const row = (i, n) => { const x = s.scenarios[i], r = actRec(lab, i);
      return `<button type="button" class="lab-act${r ? " done" : ""}${x.filing ? " lab-fil" : ""}" onclick="BLLab.go(${d.day},${i})"><span class="lab-n">${r ? "✓" : x.live ? "▶" : n}</span><span class="lab-t"><b>${E(x.title)}</b><small class="${r ? (r.best >= 80 ? "lab-ok" : "lab-low") : ""}">${statusOf(r)}</small></span></button>`; };
    const fk = filKs(s), rows = coreKs(s).map((i) => row(i, i + 1)).join("") + (fk.length ? (() => {   // the Filing Desk as one row here (its filings are listed on the day's lab page)
      const n = fk.filter((i) => actRec(lab, i)).length, go = fk.find((i) => !actRec(lab, i)), low = fk.some((i) => { const r = actRec(lab, i); return r && r.best < 80; });
      return `<button type="button" class="lab-act lab-fil${n ? " done" : ""}" onclick="BLLab.go(${d.day},${go == null ? fk[0] : go})"><span class="lab-n">🗂</span><span class="lab-t"><b>Filing Desk · ${fk.length} hands-on filings</b><small class="${n ? (low ? "lab-low" : "lab-ok") : ""}">${n ? `${n} of ${fk.length} done` : "Not started"} · not in the lab score</small></span></button>`; })() : "");
    return `<section class="lab-col"><div class="lab-col-h"><span>Day ${d.day}</span><b>${E(String(s.desk.client || lab.title).split(/[,(]/)[0])}</b><small>Lab score ${lp ? lp.best + "/100" : "—"}</small></div>${rows}</section>`;
  }).join("");
  return `<div class="lab-page lab-home">
    ${crumb(`<button class="lab-back" type="button" onclick="goto('dashboard')">← Dashboard</button>`, `Practice Lab · <b>Every activity</b>${S.isAdmin ? " · trainer preview (not saved)" : ""}`, "")}
    <div class="lab-main lab-home-b"><div class="bd-head"><h2>🧪 Practice Lab</h2><div class="bd-pills"><span class="bd-pill">Each activity is scored out of 100 · pass mark 80 · your best run counts</span></div></div>
      <div class="lab-cols">${cols}</div></div></div>`;
}
// the page fills the window between the top bar and the footer line, with no page scroll
function sizeLab(){
  const pg = document.querySelector(".lab-page"); if(!pg) return;
  if(innerWidth < 1001 || innerHeight < 480){ pg.style.height = ""; return; }
  const top = pg.getBoundingClientRect().top + (window.scrollY || 0), foot = document.querySelector(".footer-note");
  pg.style.height = Math.max(360, innerHeight - top - (foot ? foot.offsetHeight : 0) - 10) + "px";
}
addEventListener("resize", () => { if((window.state || {}).view === "lab") sizeLab(); });

/* the Legal Desk asks for these on an activity's own screens */
window.BLLab = {
  open(day){ const S = window.state; S.labDay = Number(day) || S.labDay || 1; window.goto("lab"); },
  home(){ window.state.labDay = 0; window.goto("lab"); },
  go(day, k){ sel[day] = k; this.open(day); },
  pick(day, k){ sel[day] = k; window.render(); },
  next(day){ const d = window.dayByNum(day), lab = labOf(d), s = sims()[lab.sim], k = sel[day] || 0;
    const grp = s.scenarios[k] && s.scenarios[k].filing ? filKs(s) : coreKs(s), j = grp.indexOf(k);   // the next one in its own group
    sel[day] = grp[Math.min(grp.length - 1, j + 1)]; window.render(); },
  rollUp: (id) => { const m = window.moduleById(id); if(m && m.base) rollUp(window.moduleById(m.base)); setTimeout(refreshActs, 0); },
  isLab
};

const css = document.createElement("style"); css.id = "bl-lab-css"; css.textContent = `
main.main-lab{padding-top:8px !important;padding-bottom:0 !important;max-width:none !important;}
.lab-page{display:flex;flex-direction:column;gap:8px;min-height:0;}
.lab-crumb{flex:0 0 auto;display:flex;align-items:center;gap:12px;background:rgba(255,255,255,.94);border:1px solid #CBD5E1;border-radius:10px;padding:5px 10px;min-width:0;}
.lab-back,.lab-ret{font:inherit;font-size:13px;font-weight:800;border-radius:9999px;padding:4px 12px;cursor:pointer;white-space:nowrap;}
.lab-back{background:#fff;color:#0F172A;border:1.5px solid #0F172A;} .lab-back:hover{background:#0F172A;color:#fff;}
.lab-ret{margin-left:auto;background:#fff;color:#334155;border:1px solid #CBD5E1;} .lab-ret:hover{border-color:#F59E0B;}
.lab-kick{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#64748B;}
.lab-kick b{text-transform:none;letter-spacing:0;font-size:13.5px;color:#0F172A;margin-left:2px;}
.lab-body{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:minmax(220px,24fr) minmax(0,76fr);gap:10px;}
.lab-acts{min-height:0;display:flex;flex-direction:column;gap:6px;background:#fff;border:1px solid #CBD5E1;border-radius:12px;padding:10px;overflow:hidden;}
.lab-acts-h{font-size:13px;font-weight:900;color:#0F172A;text-transform:uppercase;letter-spacing:.1em;padding:2px 4px 4px;}
.lab-act{display:grid;grid-template-columns:28px 1fr;align-items:center;gap:9px;text-align:left;font:inherit;padding:7px 10px;flex:0 0 auto;border-radius:10px;border:1.5px solid #E2E8F0;background:#fff;color:#0F172A;cursor:pointer;}
.lab-act:hover{border-color:#F59E0B;} .lab-act.on{background:#0F172A;color:#fff;border-color:#0F172A;}
.lab-n{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:#E2E8F0;color:#475569;font-weight:900;font-size:12.5px;}
.lab-act.done .lab-n{background:#10B981;color:#fff;} .lab-act.on .lab-n{background:#F59E0B;color:#0F172A;}
.lab-t{display:flex;flex-direction:column;min-width:0;} .lab-t b{font-size:14px;line-height:1.25;} .lab-t small{font-size:12px;font-weight:700;color:#64748B;}
.lab-act.on .lab-t small{color:#CBD5E1;} .lab-t small.lab-ok{color:#047857;} .lab-act.on .lab-t small.lab-ok{color:#34D399;} .lab-t small.lab-low{color:#B45309;} .lab-act.on .lab-t small.lab-low{color:#FBBF24;}
.lab-fil-h{flex:0 0 auto;margin:6px 2px 0;padding-top:6px;border-top:2px solid #F59E0B;font-size:12.5px;font-weight:900;color:#0F172A;letter-spacing:.04em;display:flex;flex-direction:column;}
.lab-fil-h small{font-size:11px;font-weight:700;color:#64748B;letter-spacing:0;}
.lab-act.lab-fil .lab-n{font-size:11px;border-radius:7px;}
.lab-acts-f{margin-top:auto;display:flex;flex-direction:column;gap:6px;padding-top:4px;}
.lab-score{font-size:12px;color:#475569;font-weight:700;text-align:center;} .lab-score b{font-family:'JetBrains Mono',ui-monospace,monospace;color:#0F172A;font-size:14px;}
.lab-all{font:inherit;font-size:13px;font-weight:800;color:#1E3A8A;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:9999px;padding:6px;cursor:pointer;} .lab-all:hover{border-color:#F59E0B;}
.lab-main{min-height:0;display:flex;flex-direction:column;padding:10px 12px;border-radius:14px;border:1px solid #E2E8F0;background:linear-gradient(rgba(255,255,255,.78),rgba(255,255,255,.86)),url("/img/us-flag-light.webp") center / cover no-repeat;box-shadow:0 10px 28px -18px rgba(15,23,42,.45);}
.lab-main > .px-box{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;}
.lab-home-b{flex:1 1 auto;gap:10px;}
.lab-cols{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));grid-template-rows:minmax(0,1fr);gap:10px;}
.lab-col{min-height:0;display:flex;flex-direction:column;gap:6px;background:#fff;border:1px solid #CBD5E1;border-radius:12px;padding:8px;overflow:hidden;}
.lab-col-h{display:flex;flex-direction:column;gap:1px;padding:2px 4px 6px;border-bottom:2px solid #F59E0B;margin-bottom:2px;}
.lab-col-h span{font-size:11.5px;font-weight:900;letter-spacing:.12em;text-transform:uppercase;color:#B45309;} .lab-col-h b{font-size:15px;color:#0F172A;line-height:1.2;}
.lab-col-h small{font:700 11.5px 'JetBrains Mono',ui-monospace,monospace;color:#475569;}
.lab-col .lab-act{padding:6px 8px;gap:7px;grid-template-columns:24px 1fr;} .lab-col .lab-n{width:22px;height:22px;font-size:11.5px;} .lab-col .lab-t b{font-size:12.5px;} .lab-col .lab-t small{font-size:11px;}
@media (max-width:1000px), (max-height:479px){ .lab-body{grid-template-columns:minmax(0,1fr);} .lab-page{height:auto !important;} .lab-main{min-height:600px;} .lab-cols{grid-template-columns:repeat(auto-fill,minmax(220px,1fr));} .lab-kick{white-space:normal;} .lab-crumb{flex-wrap:wrap;} }
`;
document.head.appendChild(css);
})();
