/* ============================================================
   🧪 The Practice Lab: its own page, not a step of the deck (the CM and EA / PA way).

   A day's steps are the lesson deck, the Knowledge Check and the Handouts. Its Practice Lab opens from the Day card's
   🧪 Practice button (and the 🧪 row of the day's Training Agenda) on a page of its own:
     • the day's activities down the left, each with its time and best mark (✓) or ▶ Start, the ▶ Live Shift last;
     • the chosen activity on the Legal Desk (js/bl-desk.js) beside them, filling the screen with no page scroll.
   Each activity is started, graded and run again on its own: its run is practice["<lab>--a<k>"] {best, last, runs, at}.
   The lab's score is the average of every activity's best (one not run counts 0), saved as practice["<lab>"], the
   record the Scorecard reads (js/cs-scorecard.js), with acts {k: best}. Once every activity is graded, the lab module
   is marked done in dayProgress (the Portal's progress and the Steps line read it).
   A day completes on its steps; the Practice Lab is its own track on the Scorecard.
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
  const acts = s.scenarios.filter((x) => !x.live).length;
  s.scenarios.forEach((sc, k) => {
    sims()[id + SEP + k] = { title: sc.title, intro: sc.task, scenarios: [sc],
      desk: Object.assign({}, s.desk, { act: k, acts, of: s.scenarios.length, live: !!sc.live, lab: s.title }) };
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
    const d = window.dayByNum(S.labDay) || window.LN_COURSE.days[0];
    app.innerHTML = window.topbar() + `<main class="main-player main-lab">${page(d)}</main>` + window.footer();
    if(window.CSPresenter) window.CSPresenter.refresh();
    sizeLab();
    return;
  }
  return _render.apply(this, arguments);
};

/* ---------- the lab's marks ---------- */
const prog = () => ((window.state || {}).progress || {});
const actRec = (lab, k) => ((prog().practice || {})[lab.id + SEP + k]) || null;
function labDone(m, rec){
  if(rec){ const p = window.dayProg(window.dayByNum(m.day), rec); return !!(p.modules && p.modules[m.id]); }
  const s = sims()[m.sim]; return !!s && s.scenarios.every((x, k) => actRec(m, k));
}
// the lab's score, from its activities' bests; saved where the Scorecard reads it
function rollUp(lab){
  const S = window.state; if(!S || S.isAdmin || !S.progress) return;
  const s = sims()[lab.sim], acts = {}; let runs = 0, at = "";
  s.scenarios.forEach((x, k) => { const r = actRec(lab, k); if(r){ acts[k] = r.best; runs += r.runs || 0; if((r.at || "") > at) at = r.at; } });
  if(!runs) return;
  const best = Math.round(s.scenarios.reduce((a, x, k) => a + (acts[k] || 0), 0) / s.scenarios.length);
  const px = S.progress.practice = S.progress.practice || {}, was = px[lab.id] || {};
  if(was.best === best && was.runs === runs) return;
  px[lab.id] = { best, last: best, runs, at, sim: lab.sim, acts };
  window.saveProgress();
  const day = window.dayByNum(lab.day);
  if(s.scenarios.every((x, k) => acts[k] != null) && S.trainee){
    const dp = S.trainee.dayProgress = S.trainee.dayProgress || {}, p = Object.assign({}, dp[day.day] || {});
    p.modules = Object.assign({}, p.modules || {}, { [lab.id]: true }); dp[day.day] = p; window.saveTrainee();
  }
}

/* ---------- the page ---------- */
const sel = {};   // day -> the activity on the desk
function page(d){
  const lab = labOf(d);
  if(!lab) return `<div class="empty">Day ${d.day} has no Practice Lab.</div>`;
  const s = sims()[lab.sim], S = window.state;
  if(sel[d.day] == null){ const k = s.scenarios.findIndex((x, i) => !actRec(lab, i)); sel[d.day] = k < 0 ? 0 : k; }
  const k = sel[d.day], vm = window.moduleById(lab.id + SEP + k);
  const lp = (prog().practice || {})[lab.id];
  const days = window.LN_COURSE.days.filter(labOf).map((x) => `<button type="button" class="${x.day === d.day ? "on" : ""}" onclick="BLLab.open(${x.day})">Day ${x.day}</button>`).join("");
  // the LSH Academy activity checklist: ✓ green when done, the activity on the desk a navy pill with a gold number, the rest grey circles
  const list = s.scenarios.map((x, i) => { const r = actRec(lab, i);
    return `<button type="button" class="lab-act${i === k ? " on" : ""}${r ? " done" : ""}" onclick="BLLab.pick(${d.day},${i})"${i === k ? ` aria-current="step"` : ""}>
      <span class="lab-n">${r && i !== k ? "✓" : x.live ? "▶" : i + 1}</span><span class="lab-t"><b>${E(x.title)}</b><small>${x.live ? `${x.steps.length} live events · on the clock` : `${x.steps.length} tasks · about ${x.minutes || 10} min`}</small></span>
      <span class="lab-m">${r ? `<i class="lab-ok">✓ ${r.best}</i>` : i === k ? "▶ Now" : ""}</span></button>`; }).join("");
  const cur = s.scenarios[k] || {};
  return `<div class="lab-page">
    <div class="lab-head">
      <button class="btn btn-ghost btn-sm lab-back" type="button" onclick="goto('day',${d.day})">← Back to Day ${d.day}</button>
      <div class="lab-title"><span class="lab-kick">Practice Lab · Day ${d.day} · ${cur.live ? "Live Shift" : `Activity ${k + 1} of ${s.scenarios.filter((x) => !x.live).length}`} · ${E(cur.title || "")}${S.isAdmin ? " · trainer preview (not saved)" : ""}</span><h1>${E(lab.title)}</h1></div>
      <div class="lab-days" role="tablist" aria-label="Days">${days}</div>
      <div class="lab-score" title="The lab's score: the average of every activity's best (one not run counts 0)">${lp ? `<b>${lp.best}</b><small>/100 lab score</small>` : `<b>—</b><small>lab score</small>`}</div>
    </div>
    <div class="lab-body">
      <nav class="lab-acts" aria-label="Day ${d.day}'s activities"><div class="lab-acts-h">Day ${d.day}'s Activities<small>${E(String(s.desk.client || "").split(/[,(]/)[0])} · ${E(s.desk.firm)}</small></div>${list}
        <div class="lab-acts-f">Pass mark 80 on each activity. Each one is scored out of 100; run any again to lift its best.</div></nav>
      <div class="lab-main">${vm ? window.CSPractice.html(vm) : ""}</div>
    </div></div>`;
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
  pick(day, k){ sel[day] = k; window.render(); },
  next(day){ const d = window.dayByNum(day), lab = labOf(d), n = sims()[lab.sim].scenarios.length; sel[day] = Math.min(n - 1, (sel[day] || 0) + 1); window.render(); },
  rollUp: (id) => { const m = window.moduleById(id); if(m && m.base) rollUp(window.moduleById(m.base)); },
  isLab
};

const css = document.createElement("style"); css.id = "bl-lab-css"; css.textContent = `
main.main-lab{padding-top:10px !important;padding-bottom:0 !important;max-width:none !important;}
.lab-page{display:flex;flex-direction:column;gap:10px;min-height:0;}
.lab-head{display:flex;align-items:center;gap:14px;flex-wrap:wrap;background:linear-gradient(180deg,#262B45,#161829);border-radius:14px;padding:10px 16px;color:#fff;box-shadow:0 10px 24px -14px rgba(22,24,41,.7);}
.lab-head .btn-ghost{background:#fff;color:#1E2340;}
.lab-title{display:flex;flex-direction:column;min-width:0;flex:1 1 auto;}
.lab-kick{font-size:12.5px;font-weight:900;letter-spacing:.08em;text-transform:uppercase;color:#F5C451;}
.lab-title h1{margin:0;font-size:clamp(20px,1.3vw + 8px,28px);font-weight:900;line-height:1.15;color:#fff;}
.lab-days{display:flex;gap:4px;} .lab-days button{font:inherit;font-size:13px;font-weight:800;padding:5px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.3);background:transparent;color:#E8EBF5;cursor:pointer;}
.lab-days button.on{background:#F5C451;color:#1E2340;border-color:#F5C451;}
.lab-score{display:flex;flex-direction:column;align-items:center;background:rgba(255,255,255,.1);border-radius:12px;padding:4px 14px;line-height:1.1;}
.lab-score b{font-size:24px;color:#F5C451;} .lab-score small{font-size:11.5px;color:#C9CEE0;font-weight:700;}
.lab-body{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:minmax(230px,300px) minmax(0,1fr);gap:10px;}
.lab-acts{min-height:0;display:flex;flex-direction:column;gap:6px;background:#fff;border:1px solid #CBD2E1;border-radius:14px;padding:10px;overflow:hidden;}
.lab-acts-h{font-size:12.5px;font-weight:900;color:#B5651F;text-transform:uppercase;letter-spacing:.05em;padding:2px 4px 4px;}
.lab-act{display:grid;grid-template-columns:30px 1fr auto;align-items:center;gap:8px;text-align:left;font:inherit;padding:6px 10px;flex:0 0 auto;border-radius:10px;border:1.5px solid #DCE0EA;background:#F7F8FB;color:#1B1E2E;cursor:pointer;}
.lab-act:hover{border-color:#DB8437;} .lab-act.on{background:#1E2340;color:#fff;border-color:#1E2340;}
.lab-n{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#1E2340;color:#F5C451;font-weight:900;font-size:13px;}
.lab-act.on .lab-n{background:#F5C451;color:#1E2340;}
.lab-t{display:flex;flex-direction:column;min-width:0;} .lab-t b{font-size:14.5px;line-height:1.25;} .lab-t small{font-size:12px;font-weight:700;opacity:.75;}
.lab-m{font-size:12.5px;font-weight:900;white-space:nowrap;color:#B5651F;} .lab-act.done .lab-m{color:#11734b;} .lab-act.on .lab-m{color:#F5C451;}
.lab-acts-f{margin-top:auto;font-size:12px;color:#5A6076;font-weight:600;padding:4px;}
.lab-main{min-height:0;display:flex;flex-direction:column;}
.lab-main > .px-box{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;}
@media (max-width:1000px), (max-height:479px){ .lab-body{grid-template-columns:1fr;} .lab-page{height:auto !important;} .lab-main{min-height:600px;} }
`;
document.head.appendChild(css);
})();
