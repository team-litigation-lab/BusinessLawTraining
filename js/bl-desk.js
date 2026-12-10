/* ============================================================
   🖥 The Legal Desk: the Business Law Practice Lab, played on the firm's workstation.

   Every Practice Lab activity opens on Ashford Business Law Group's desk, the way the work arrives on a real one:
     • the attorney's assignment comes in Chat (the left of the task panel);
     • each exhibit opens in the app it lives in: 📧 Mail (an email), 🗂 Matter File (intake notes, logs, task boards),
       🏛 State Business Portal (a name, entity or UCC search, a filing notice), ⚖ Court Portal (a court notice or page),
       💬 Messages (a client's text) and 📄 Documents (agreements, drafts, ledgers, cap tables);
     • the questions sit in the task panel beside them, and each answer gets its feedback there.
   The last activity is the ▶ Live Shift (scenario.live): the next morning on the same file. Events arrive one at a time
   (an email, a ringing phone, a chat from the attorney, a text, a calendar or portal alert), each on a clock: the trainee
   makes the call, then writes the reply (js/cs-practice.js grades it: the call, its key points, in time).

   One screen: the desk fills the step and never scrolls. On a window with room for it (1001 × 480 or more) each pane
   is fitted to its space (its text scales down a little when an exhibit is long), and a long exhibit pages instead.
   A phone keeps the ordinary page scroll.

   CSPractice (js/cs-practice.js) asks CSDesk to draw any sim that has a "desk" (tools/build_platform.py writes it).
   The Knowledge Check keeps the plain layout, fitted to one screen the same way.
   ============================================================ */
(function(){
const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ROOM = () => innerWidth >= 1001 && innerHeight >= 480;   // under this, the page scrolls as it always did

/* ---------- which app an exhibit opens in ---------- */
const APPS = {
  mail:   { icon: "📧", name: "Mail", title: "Mail · Inbox" },
  matter: { icon: "🗂", name: "Matter File", title: "Matter File" },
  portal: { icon: "🏛", name: "State Portal", title: "State Business Portal" },
  court:  { icon: "⚖", name: "Court", title: "Court Portal" },
  text:   { icon: "💬", name: "Messages", title: "Messages" },
  docs:   { icon: "📄", name: "Documents", title: "Documents" },
  phone:  { icon: "📞", name: "Phone", title: "Phone · Line 2" },
  chat:   { icon: "🗨", name: "Chat", title: "Chat" },
  calendar: { icon: "📅", name: "Calendar", title: "Calendar" }
};
function appOf(ex){
  const l = (ex.label || "").toLowerCase(), c = String(ex.content || "").trim(), c0 = c.slice(0, 160).toLowerCase();
  if(/text message|\btext\b|sms/.test(l)) return "text";
  if(/^from:/i.test(c) && !/data sheet|instructions and/.test(l)) return "mail";
  if(/bizfile|secretary of state|ucc search|uspto|state business/.test(l + " " + c0)) return "portal";
  if(/court|bankruptcy|notice of|docket|courtroom|lasc|pacer/.test(l + " " + c0)) return "court";
  if(/intake|notes|log|questionnaire|task board|snapshot|account summary|pending events|matter/.test(l)) return "matter";
  return "docs";
}
// An email exhibit: its header lines (From/To/Date/Re/Subject/Cc) and its body.
function mailParts(c){
  const lines = String(c).split("\n"), head = [];
  let i = 0;
  for(; i < lines.length; i++){
    const m = lines[i].match(/^(From|To|Cc|Date|Re|Subject|Sent):\s*(.*)$/i);
    if(!m) break;
    head.push([m[1], m[2]]);
  }
  return { head, body: lines.slice(i).join("\n").replace(/^\s+/, "") };
}
const shortLabel = (l) => String(l || "").replace(/^Exhibit\s+\d+\s*[-–—:]\s*/i, "");
const exNum = (l) => (String(l || "").match(/^Exhibit\s+(\d+)/i) || [])[1] || "";

function exhibitBody(ex, app){
  const c = String(ex.content || "");
  if(app === "mail"){
    const p = mailParts(c), h = Object.fromEntries(p.head.map(([k, v]) => [k.toLowerCase(), v]));
    return `<div class="bd-mail"><div class="bd-mail-h">
      <div class="bd-mail-subj">${E(h.subject || h.re || shortLabel(ex.label))}</div>
      ${p.head.filter(([k]) => !/^(subject|re)$/i.test(k)).map(([k, v]) => `<div><b>${E(k)}:</b> ${E(v)}</div>`).join("")}</div>
      <div class="bd-pre">${E(p.body)}</div></div>`;
  }
  if(app === "text") return `<div class="bd-texts">${c.split("\n").filter((x) => x.trim()).map((x, i) => `<div class="bd-bubble ${i === 0 ? "meta" : ""}">${E(x)}</div>`).join("")}</div>`;
  if(app === "portal" || app === "court"){
    const host = app === "portal" ? "business-portal.state.example" : "efile.court.example";
    return `<div class="bd-browser"><div class="bd-url">🔒 https://${host}/${app === "portal" ? "search" : "case"}</div><div class="bd-pre bd-page">${E(c)}</div></div>`;
  }
  if(app === "matter") return `<div class="bd-pre bd-matter">${E(c)}</div>`;
  return `<div class="bd-paper"><div class="bd-pre">${E(c)}</div></div>`;
}

/* ---------- the desk's frame ---------- */
const deskOf = (sim) => sim.desk || {};
const attyShort = (d) => String(d.atty || "the attorney");
function clock(day){ const dd = ["", "Thursday, Dec 3", "Thursday, Dec 3", "Thursday, Dec 3", "Thursday, Dec 3", "Thursday, Dec 3"][day] || "Thursday, Dec 3"; return dd; }

function topBar(sim, extra){
  const d = deskOf(sim);
  return `<div class="bd-top"><span class="bd-brand">🖥 ${E(d.firm || "Legal Desk")} · Legal Desk</span>
    <span class="bd-matter-pill" title="${E(d.matter)}">📁 ${E(String(d.client || "").split(/[,(]/)[0])}</span>${extra || ""}</div>`;
}
function rail(apps, active, mid){
  return `<nav class="bd-rail" aria-label="Apps">${Object.keys(APPS).filter((k) => !["phone", "calendar"].includes(k) || apps.includes(k)).map((k) => {
    const a = APPS[k], has = apps.includes(k);
    return `<button type="button" class="bd-app${k === active ? " on" : ""}${has ? " has" : ""}" ${has ? `onclick="CSDesk.openApp('${mid}','${k}')"` : "disabled"} title="${E(a.name)}"><span>${a.icon}</span><small>${E(a.name)}</small></button>`;
  }).join("")}</nav>`;
}
const view = {};   // module id -> { ex: exhibit index shown, page }

function attyBubble(sim, text, time){
  const d = deskOf(sim);
  return `<div class="bd-chat"><div class="bd-av">VA</div><div><div class="bd-chat-h"><b>${E(attyShort(d))}</b> <span>${E(time || "8:58 AM")}</span></div><div class="bd-chat-b">${E(text)}</div></div></div>`;
}

/* ---------- the three screens ---------- */
function intro(m, sim, all, prev){
  const d = deskOf(sim);
  if(d.act != null){   // one activity of the lab (js/bl-lab.js): the LSH Academy skill-activity brief, then sign in to the desk
    const sc = sim.scenarios[0], ex = sc.exhibits || [], M = (x) => `<code class="ax-m">${E(x)}</code>`;
    const todo = sc.live
      ? [`Read the shift rules: ${(sc.rules || []).length} rules for the morning.`, `${M(sc.steps.length + " events")} arrive one at a time, each on its own clock: make the call, then write the reply.`, `Scored on the call ${M("60")}, the reply's key points ${M("30")} and being in time ${M("10")}; pass mark ${M("80")}.`]
      : [`Open the exhibits in the desk's apps first: ${ex.map((x) => M(String(x.label || "").replace(/^Exhibit\s*/i, "Ex. "))).join(" · ") || "the attorney's message"}.`, `Work the ${M(sc.steps.length + " tasks")} in order. Each one is graded as you go, out of ${M("100")}.`, `Pass mark ${M("80")}. Your best run counts: run it again to lift it.`];
    const handout = (window.LN_COURSE.days.find((x) => x.day === d.day) || {}).modules, hf = handout && handout.find((x) => x.kind === "files");
    const hlink = hf && (hf.items ? (hf.items[0] || {}).link : hf.link);
    return `<div class="bd-desk bd-intro">${topBar(sim)}<div class="bd-intro-b bd-fit"><div class="bd-login ax-brief">
      <div class="ax-bhead"><div class="ax-bh-t"><h3>${E(sc.title)}</h3><span class="ax-badge">${sc.live ? "Live Shift" : "Skill Activity"}</span>
        <p class="ax-btask">📝 Your Task · ${sc.live ? "the next morning on the same file" : `Activity ${d.act + 1} of ${d.acts} · about ${sc.minutes || 10} minutes`}</p></div>
        <button type="button" class="ax-tips" onclick="BLA.tips(${sc.live ? "true" : "false"})">💡 Tips</button></div>
      <div class="ax-case"><span class="ax-case-ic" aria-hidden="true">📁</span><div><b>Your Case · ${E(String(d.client || "").split(/[,(]/)[0])}</b><p>${E(sc.task)}</p></div></div>
      <h4 class="ax-todo-h">What to do</h4>
      <ol class="ax-todo">${todo.map((t, k) => `<li><i>${k + 1}</i><span>${t}</span></li>`).join("")}</ol>
      ${prev ? `<p class="bd-meta">Your best so far: <b>${prev.best}</b> (${prev.runs} run${prev.runs === 1 ? "" : "s"})</p>` : ""}
      <div class="ax-bact">
        <button class="btn btn-primary" type="button" onclick="CSPractice.start('${m.id}')">${sc.live ? "▶ Start the shift" : "🖥 Sign in to the Legal Desk →"}</button>
        ${ex.length ? `<button class="btn ax-navy" type="button" onclick="BLA.caseFiles('${m.id}')">📁 Case Files</button>` : ""}
        ${hlink ? `<a class="btn ax-navy" href="${E(hlink)}" target="_blank" rel="noopener">📄 Day ${d.day} Handouts ↗</a>` : ""}
      </div></div></div></div>`;
  }
  const acts = sim.scenarios.filter((s) => !s.live).length, live = sim.scenarios.find((s) => s.live);
  return `<div class="bd-desk bd-intro">${topBar(sim)}
    <div class="bd-intro-b bd-fit">
      <div class="bd-login"><div class="bd-login-logo">⚖</div><h3>${E(d.firm)}</h3><p class="bd-login-sub">Legal Desk · sign-in for the ${E(d.role || "legal assistant")}</p>
        <p>${E(sim.intro)}</p>
        <ul class="bd-plan">${sim.scenarios.map((s, i) => `<li>${s.live ? "▶" : `<b>${i + 1}</b>`} ${E(s.title)} <span>${s.live ? `${s.steps.length} live events` : `about ${s.minutes || 10} min`}</span></li>`).join("")}</ul>
        <p class="bd-meta">${acts} activities${live ? " + the Live Shift" : ""} · ${all.length} tasks · scored out of 100 · pass mark 80${prev ? ` · your best so far: <b>${prev.best}</b>` : ""}</p>
        <button class="btn btn-primary" type="button" onclick="CSPractice.start('${m.id}')">Sign in to the desk →</button></div>
    </div></div>`;
}

function step(m, sim, r, all, cur, sc, st, inner, score){
  const id = m.id, d = deskOf(sim), nInSc = sc.steps.length, k = cur.k;
  const actN = d.act != null ? d.act : cur.si, actOf = d.acts != null ? d.acts : sim.scenarios.filter((s) => !s.live).length;
  const head = `<span class="bd-prog">${sc.live ? "▶ Live Shift" : `Activity ${actN + 1} of ${actOf}`} · ${sc.live ? "Event" : "Task"} ${k + 1} of ${nInSc}</span><span class="bd-score">Score ${score}</span>`;
  if(st.t === "event") return eventStep(m, sim, r, sc, st, inner, head);
  // the attorney's assignment is the activity's first window (💬 Chat), then each exhibit in its own app
  const exs = [{ label: "Assignment from " + attyShort(d), chat: true }].concat(sc.exhibits || []), v = view[id] || (view[id] = { si: -1 });
  if(v.si !== cur.si){ v.si = cur.si; v.ex = 0; }
  const appOfX = (x) => x.chat ? "chat" : appOf(x);
  const apps = [...new Set(exs.map(appOfX))];
  const ex = exs[v.ex] || exs[0], app = appOfX(ex);
  const tabs = `<div class="bd-tabs" role="tablist">${exs.map((x, i) => `<button type="button" role="tab" class="${i === v.ex ? "on" : ""}" onclick="CSDesk.show('${id}',${i})">${APPS[appOfX(x)].icon} ${x.chat ? "Atty. Ashford" : E((exNum(x.label) ? "Ex. " + exNum(x.label) + " " : "") + shortLabel(x.label))}</button>`).join("")}</div>`;
  return `<div class="bd-desk">${topBar(sim, head)}
    <div class="bd-body">${rail(apps, app, id)}
      <section class="bd-win" aria-label="${E(APPS[app].title)}"><div class="bd-win-bar"><i></i><i></i><i></i><b>${APPS[app].icon} ${E(APPS[app].title)}</b><span>${E(sc.title)}</span></div>
        ${tabs}<div class="bd-win-b bd-fit">${ex.chat ? `<div class="bd-chatwin">${attyBubble(sim, sc.task, "8:58 AM")}<p class="bd-meta">${exs.length > 1 ? `📎 ${exs.length - 1} exhibit${exs.length > 2 ? "s" : ""} attached: open ${exs.length > 2 ? "each" : "it"} in its tab above.` : ""}</p></div>` : exhibitBody(ex, app)}</div></section>
      <aside class="bd-task"><div class="bd-task-b bd-fit">
        <button type="button" class="bd-from" onclick="CSDesk.show('${id}',0)">💬 <b>${E(attyShort(d))}</b>: ${E(String(sc.task).slice(0, 90))}${String(sc.task).length > 90 ? "…" : ""}</button>
        <div class="bd-q"><div class="bd-q-h">📝 Your task</div>${st.who ? `<div class="px-line"><span class="px-who">${E(st.who)}</span><span class="px-say">${E(st.line)}</span></div>` : ""}<p class="px-q">${E(st.q)}</p>${inner}</div>
      </div></aside>
    </div></div>`;
}

function eventStep(m, sim, r, sc, st, inner, head){
  const id = m.id;
  if(!r.t0) r.t0 = Date.now();
  const app = { email: "mail", phone: "phone", chat: "chat", text: "text", calendar: "calendar", portal: "portal" }[st.channel] || "mail";
  const timer = r.answered ? "" : `<span class="bd-timer" id="bd-timer-${id}" data-end="${r.t0 + (st.minutes || 3) * 60000}">⏱ --:--</span>`;
  let body;
  if(app === "phone") body = `<div class="bd-call"><div class="bd-call-h"><span class="bd-ring">📞</span><div><b>${E(st.from)}</b><small>Incoming call · ${E(st.at)} · ${E(st.subject)}</small></div></div>
      <div class="bd-transcript">${st.body.map((x) => `<p>${E(x)}</p>`).join("")}</div></div>`;
  else if(app === "chat") body = `<div class="bd-texts">${st.body.map((x) => `<div class="bd-bubble in"><b>${E(String(st.from).split("·")[0])}</b> ${E(x)}</div>`).join("")}</div>`;
  else if(app === "text") body = `<div class="bd-texts"><div class="bd-bubble meta">${E(st.from)} · ${E(st.at)}</div>${st.body.map((x) => `<div class="bd-bubble in">${E(x)}</div>`).join("")}</div>`;
  else if(app === "calendar") body = `<div class="bd-alert"><div class="bd-alert-h">📅 ${E(st.subject)}</div><div class="bd-mail-h"><div><b>When:</b> ${E(st.at)}</div><div><b>From:</b> ${E(st.from)}</div></div>${st.body.map((x) => `<p>${E(x)}</p>`).join("")}</div>`;
  else if(app === "portal") body = `<div class="bd-browser"><div class="bd-url">🔒 https://business-portal.state.example/notices</div><div class="bd-page"><div class="bd-mail-subj">${E(st.subject)}</div><p class="bd-meta">${E(st.from)} · ${E(st.at)}</p>${st.body.map((x) => `<p>${E(x)}</p>`).join("")}</div></div>`;
  else body = `<div class="bd-mail"><div class="bd-mail-h"><div class="bd-mail-subj">${E(st.subject)}</div><div><b>From:</b> ${E(st.from)}</div><div><b>To:</b> Legal Assistant</div><div><b>Received:</b> ${E(st.at)}</div></div><div class="bd-pre">${E(st.body.join("\n"))}</div></div>`;
  const feed = sc.steps.map((e, i) => { const k = (r.at - (window.CSPractice.steps(sim).findIndex((x) => x.st === sc.steps[0]))); const state = i < k ? "done" : i === k ? "now" : "next";
    return `<li class="${state}">${state === "next" ? "🔒" : APPS[{ email: "mail", phone: "phone", chat: "chat", text: "text", calendar: "calendar", portal: "portal" }[e.channel] || "mail"].icon} <b>${E(e.at)}</b> ${state === "next" ? "…" : E(e.subject)}</li>`; }).join("");
  return `<div class="bd-desk bd-live">${topBar(sim, head + timer)}
    <div class="bd-body">
      <aside class="bd-feed"><div class="bd-feed-h">📥 Incoming</div><ol>${feed}</ol>
        <details class="bd-rules"><summary>Desk rules</summary><ul>${(sc.rules || []).map((x) => `<li>${E(x)}</li>`).join("")}</ul></details></aside>
      <section class="bd-win bd-win-${app}"><div class="bd-win-bar"><i></i><i></i><i></i><b>${APPS[app].icon} ${E(APPS[app].title)}</b><span>${E(st.at)}</span></div>
        <div class="bd-win-b bd-fit">${body}</div></section>
      <aside class="bd-task"><div class="bd-task-b bd-fit"><div class="bd-q"><div class="bd-q-h">⚡ ${E(st.q)}</div>${inner}</div></div></aside>
    </div></div>`;
}

function done(m, sim, r, s, prev){
  const pass = s >= 80, d = deskOf(sim);
  if(window.BLLab) window.BLLab.rollUp(m.id);
  const nextBtn = d.act != null && d.act < d.of - 1 ? `<button class="btn btn-primary" type="button" onclick="BLLab.next(${d.day})">Next: ${d.act + 1 >= d.acts ? "▶ the Live Shift" : `Activity ${d.act + 2}`} →</button>` : "";
  return `<div class="bd-desk bd-intro">${topBar(sim)}<div class="bd-intro-b bd-fit"><div class="bd-login">
    <div class="bd-login-logo">${pass ? "🏆" : "📋"}</div><h3>${E(sim.title)}: ${s}/100</h3>
    <p>${pass ? `Shift complete. ${E(attyShort(deskOf(sim)))} would trust you with this file.` : "Go back over the feedback on each task, then run the desk again: aim for 80 or more."}${prev ? ` Your best: <b>${prev.best}</b> (${prev.runs} run${prev.runs === 1 ? "" : "s"}).` : ""}</p>
    <div class="bd-done-btns"><button class="btn btn-ghost" type="button" onclick="CSPractice.reset('${m.id}')">↻ Run it again</button>${nextBtn}</div></div></div></div>`;
}

/* ---------- one screen: fit each pane to its room ---------- */
function fitAll(){
  const room = ROOM();
  document.querySelectorAll(".stage-module .px-box, .lab-main .px-box").forEach((box) => {
    const desk = box.querySelector(".bd-desk");
    if(desk){ desk.querySelectorAll(".bd-fit").forEach((f) => fit(f, room)); return; }
    const body = box.closest(".stage-body"); if(body) fit(body, room, [box]);   // the Knowledge Check
  });
  document.querySelectorAll(".lab-acts").forEach((f) => fit(f, room));
  document.querySelectorAll(".stage .ag-list, .stage .ag-focus").forEach((f) => fit(f, room));   // the Training Agenda's two panes
  document.querySelectorAll(".stage-module .stage-body:has(> .tools-grid), .stage-module .stage-body:has(> .tools-wrap)").forEach((b) => fit(b, room));
}
// A pane keeps its size; what is in it scales down (CSS zoom on its contents) until nothing overflows. Never below 55%.
function fit(pane, room, kids){
  kids = kids || [...pane.children];
  kids.forEach((k) => (k.style.zoom = ""));
  pane.scrollTop = 0;
  if(!room) return;
  const over = () => pane.scrollHeight > pane.clientHeight + 1;
  let z = 1;
  while(over() && z > 0.55){ z = Math.round((z - 0.03) * 100) / 100; kids.forEach((k) => (k.style.zoom = z)); }
  pane.scrollTop = 0;   // a pane never scrolls: redraw's scrollIntoView must not leave it scrolled
}
let queued = false;
const fitSoon = () => { if(queued) return; queued = true; requestAnimationFrame(() => { queued = false; fitAll(); }); };
new MutationObserver(fitSoon).observe(document.documentElement, { childList: true, subtree: true });
addEventListener("resize", fitSoon);
// the Live Shift clock
setInterval(() => document.querySelectorAll(".bd-timer").forEach((t) => {
  const left = Math.round((Number(t.dataset.end) - Date.now()) / 1000), a = Math.abs(left);
  t.textContent = (left < 0 ? "⏱ over by " : "⏱ ") + Math.floor(a / 60) + ":" + String(a % 60).padStart(2, "0");
  t.classList.toggle("late", left < 0); t.classList.toggle("soon", left >= 0 && left < 45);
}), 500);

/* ---------- the look ---------- */
const css = document.createElement("style"); css.id = "bl-desk-css"; css.textContent = `
.stage-module:has(.bd-desk) .stage-body{overflow:hidden !important;display:flex;flex-direction:column;}
.stage-module:has(.bd-desk) .stage-chiprow{display:none !important;}
.stage-module:has(.bd-desk) .stage-title{font-size:11px !important;margin:0 !important;}
.stage-module:has(.bd-desk) .stage-banner{font-size:clamp(17px,1.2vw + 4px,22px) !important;margin:0 0 6px !important;padding:0 !important;}
.stage-module:has(.bd-desk) .stage-banner::after{display:none !important;}
.bd-desk .px-q{font-size:15.5px !important;font-weight:800 !important;line-height:1.35 !important;}
.bd-desk .px-opt{font-size:14.5px !important;font-weight:700 !important;line-height:1.3 !important;}
.bd-desk .px-fb,.bd-desk .px-order,.bd-desk .px-order li,.bd-desk .px-meta,.bd-desk .px-kp,.bd-desk .px-sent p,.bd-desk .px-model p{font-size:14px !important;line-height:1.35 !important;font-weight:600 !important;}
.bd-desk .px-should{font-size:12.5px !important;}
.bd-from{all:unset;cursor:pointer;display:block;font-size:13px;color:#3A4058;background:#F3F5FA;border-radius:8px;padding:6px 10px;line-height:1.35;}
.bd-from:hover{background:#E9EEF8;}
.bd-chatwin{display:flex;flex-direction:column;gap:10px;}
.bd-chatwin .bd-chat-b{font-size:15.5px;}
.stage-module .px-box:has(.bd-desk){flex:1 1 auto;min-height:0;display:flex;flex-direction:column;}
.bd-done-btns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;}
.bd-desk{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;background:#EEF1F7;border-radius:12px;overflow:hidden;border:1px solid #C9D0E0;box-shadow:0 10px 30px -18px rgba(22,24,41,.6);color:#1B1E2E;}
.bd-top{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:7px 12px;background:linear-gradient(180deg,#1E2340,#161829);color:#E8EBF5;font-size:13.5px;font-weight:800;}
.bd-brand{letter-spacing:.02em;}
.bd-matter-pill{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:2px 10px;font-weight:700;max-width:34ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.bd-prog{margin-left:auto;color:#F5C451;} .bd-score{background:#F5C451;color:#1E2340;border-radius:999px;padding:2px 10px;}
.bd-timer{background:#2F6B4A;color:#fff;border-radius:999px;padding:2px 10px;font-variant-numeric:tabular-nums;}
.bd-timer.soon{background:#B5651F;} .bd-timer.late{background:#9B1C1C;}
.bd-body{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:76px minmax(0,1.15fr) minmax(0,1fr);gap:10px;padding:10px;}
.bd-live .bd-body{grid-template-columns:200px minmax(0,1.1fr) minmax(0,1fr);}
.bd-rail{display:flex;flex-direction:column;gap:6px;}
.bd-app{display:flex;flex-direction:column;align-items:center;gap:1px;padding:6px 2px;border-radius:10px;border:1px solid transparent;background:transparent;font:inherit;color:#7A8199;cursor:default;opacity:.55;}
.bd-app span{font-size:20px;line-height:1.1;} .bd-app small{font-size:10.5px;font-weight:800;}
.bd-app.has{opacity:1;color:#1E2340;cursor:pointer;background:#fff;border-color:#D6DCEA;}
.bd-app.on{background:#1E2340;color:#fff;border-color:#1E2340;}
.bd-win{min-height:0;display:flex;flex-direction:column;background:#fff;border:1px solid #CBD2E1;border-radius:10px;overflow:hidden;}
.bd-win-bar{display:flex;align-items:center;gap:6px;padding:6px 10px;background:#E4E8F1;border-bottom:1px solid #CBD2E1;font-size:13px;}
.bd-win-bar i{width:10px;height:10px;border-radius:50%;background:#E5534B;display:inline-block;} .bd-win-bar i:nth-child(2){background:#E0A43A;} .bd-win-bar i:nth-child(3){background:#3FA34D;}
.bd-win-bar b{margin-left:6px;} .bd-win-bar span{margin-left:auto;color:#4A5160;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.bd-tabs{display:flex;gap:4px;padding:6px 8px 0;background:#F4F6FA;border-bottom:1px solid #DCE0EA;flex-wrap:wrap;}
.bd-tabs button{font:inherit;font-size:12.5px;font-weight:800;padding:5px 10px;border:1px solid #DCE0EA;border-bottom:none;border-radius:8px 8px 0 0;background:#E9EDF5;color:#3A4058;cursor:pointer;max-width:30ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.bd-tabs button.on{background:#fff;color:#1E2340;box-shadow:inset 0 3px 0 #DB8437;}
.bd-win-b{flex:1 1 auto;min-height:0;overflow:hidden;padding:12px 14px;}
.bd-pre{white-space:pre-wrap;font-size:14.5px;line-height:1.5;font-weight:600;}
.bd-mail-h{border-bottom:1px solid #E3E6EE;padding-bottom:8px;margin-bottom:10px;font-size:13.5px;color:#3A4058;font-weight:600;}
.bd-mail-subj{font-size:17px;font-weight:900;color:#1E2340;margin-bottom:4px;}
.bd-browser{border:1px solid #DCE0EA;border-radius:8px;overflow:hidden;}
.bd-url{background:#F1F3F8;padding:5px 10px;font-size:12.5px;color:#3A4058;font-family:ui-monospace,Menlo,monospace;border-bottom:1px solid #DCE0EA;}
.bd-page{padding:10px 12px;}
.bd-matter{background:#FBFAF6;border-left:4px solid #DB8437;padding:8px 12px;border-radius:6px;}
.bd-paper{background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.12);padding:14px 18px;border-radius:4px;font-family:Georgia,"Times New Roman",serif;}
.bd-paper .bd-pre{font-weight:500;}
.bd-texts{display:flex;flex-direction:column;gap:8px;}
.bd-bubble{align-self:flex-start;max-width:90%;background:#E9EEF8;border-radius:14px 14px 14px 4px;padding:8px 12px;font-size:14.5px;font-weight:600;}
.bd-bubble.meta{align-self:center;background:none;color:#5A6076;font-size:12.5px;padding:0;}
.bd-task{min-height:0;display:flex;flex-direction:column;background:#fff;border:1px solid #CBD2E1;border-radius:10px;overflow:hidden;}
.bd-task-b{flex:1 1 auto;min-height:0;overflow:hidden;padding:10px 12px;display:flex;flex-direction:column;gap:10px;}
.bd-chat{display:flex;gap:8px;align-items:flex-start;}
.bd-av{flex:0 0 34px;height:34px;border-radius:50%;background:#1E2340;color:#F5C451;font-weight:900;font-size:13px;display:grid;place-items:center;}
.bd-chat-h{font-size:13px;color:#4A5160;} .bd-chat-h b{color:#1E2340;}
.bd-chat-b{background:#F3F5FA;border-radius:4px 14px 14px 14px;padding:8px 12px;font-size:14.5px;font-weight:600;line-height:1.45;}
.bd-q{border-top:2px solid #EEF0F6;padding-top:8px;}
.bd-q-h{font-size:12.5px;font-weight:900;letter-spacing:.06em;text-transform:uppercase;color:#B5651F;margin-bottom:4px;}
.bd-q .px-q{margin:0 0 8px;}
.bd-q .px-opt{padding:8px 12px;min-height:38px;}
.bd-feed{min-height:0;display:flex;flex-direction:column;gap:8px;background:#fff;border:1px solid #CBD2E1;border-radius:10px;padding:10px;overflow:hidden;}
.bd-feed-h{font-weight:900;font-size:13px;}
.bd-feed ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px;font-size:12.5px;}
.bd-feed li{padding:6px 8px;border-radius:8px;background:#F3F5FA;line-height:1.3;}
.bd-feed li.now{background:#FFF1DE;box-shadow:inset 3px 0 0 #DB8437;font-weight:800;} .bd-feed li.done{opacity:.6;} .bd-feed li.next{color:#8A90A6;}
.bd-rules{font-size:12.5px;margin-top:auto;} .bd-rules summary{cursor:pointer;font-weight:900;} .bd-rules ul{margin:6px 0 0;padding-left:16px;}
.bd-call-h{display:flex;gap:10px;align-items:center;background:#16324A;color:#fff;border-radius:10px;padding:10px 12px;margin-bottom:10px;}
.bd-call-h small{display:block;color:#BFD3E6;font-weight:600;} .bd-ring{font-size:24px;animation:bdring 1s ease-in-out infinite;}
@keyframes bdring{0%,100%{transform:rotate(0)}25%{transform:rotate(-14deg)}75%{transform:rotate(14deg)}}
.bd-transcript p{margin:0 0 6px;font-size:14.5px;font-weight:600;}
.bd-alert{border:2px solid #DB8437;border-radius:10px;padding:10px 12px;background:#FFF8EE;} .bd-alert-h{font-weight:900;font-size:16px;margin-bottom:6px;}
.px-reply textarea{width:100%;font:inherit;font-size:14.5px;border:1.5px solid #CFC9BF;border-radius:10px;padding:8px 10px;resize:none;}
.px-sent{background:#EEF6FF;border-radius:10px;padding:8px 12px;margin-top:8px;} .px-sent p{margin:4px 0 0;font-size:14px;}
.px-kp{list-style:none;margin:8px 0 0;padding:0;font-size:14px;display:flex;flex-direction:column;gap:3px;} .px-kp li.ok{color:#0E5A3A;} .px-kp li.bad{color:#8A1C12;}
.px-model{margin-top:6px;font-size:14px;} .px-model summary{cursor:pointer;font-weight:800;color:#1E2340;}
.bd-intro-b{flex:1 1 auto;min-height:0;overflow:hidden;display:grid;place-items:center;padding:14px;background:radial-gradient(circle at 30% 20%,#2A3157,#161829 70%);}
.bd-login{width:min(860px,100%);background:#fff;border-radius:14px;padding:18px 24px;box-shadow:0 20px 50px -20px rgba(0,0,0,.6);text-align:center;}
.bd-login-logo{font-size:34px;} .bd-login h3{margin:4px 0;font-size:24px;color:#1E2340;} .bd-login-sub{color:#B5651F;font-weight:800;margin:0 0 8px;}
.bd-login p{font-size:14.5px;line-height:1.5;text-align:left;}
.bd-plan{list-style:none;margin:8px 0;padding:0;display:flex;flex-direction:column;gap:4px;text-align:left;font-size:14.5px;font-weight:700;}
.bd-plan li{display:flex;gap:8px;align-items:center;background:#F3F5FA;border-radius:8px;padding:5px 10px;} .bd-plan li b{background:#1E2340;color:#F5C451;border-radius:50%;width:22px;height:22px;display:grid;place-items:center;font-size:12px;flex:0 0 22px;}
.bd-plan li span{margin-left:auto;color:#5A6076;font-size:12.5px;white-space:nowrap;}
.bd-meta{color:#4A5160;font-size:13px !important;text-align:center !important;}
.bd-empty{color:#5A6076;font-style:italic;}
@media (max-width:1000px), (max-height:479px){
  .stage-module:has(.bd-desk) .stage-body{overflow-y:auto !important;}
  .bd-body,.bd-live .bd-body{grid-template-columns:1fr;} .bd-rail{flex-direction:row;flex-wrap:wrap;}
  .bd-win-b,.bd-task-b,.bd-intro-b{overflow:visible;}
}`;
document.head.appendChild(css);

window.CSDesk = {
  wants: (m, sim) => !!(sim && sim.desk),
  intro, step, done,
  show(id, i){ const v = view[id] || (view[id] = {}); v.ex = i; window.CSPractice && redrawBox(id); },
  openApp(id, app){
    const m = window.moduleById(id), sim = window.CSPractice.sims()[m.sim], r = window.CSPractice.run(id);
    const cur = window.CSPractice.steps(sim)[r.at], exs = sim.scenarios[cur.si].exhibits || [];
    if(app === "chat") return this.show(id, 0);
    const i = exs.findIndex((x) => appOf(x) === app); if(i >= 0) this.show(id, i + 1);
  },
  appOf
};
function redrawBox(id){ const el = document.getElementById("px-" + id), m = window.moduleById(id); if(el && m) el.innerHTML = window.CSPractice.html(m).replace(/^<div class="px-box" id="px-[^"]+">|<\/div>$/g, ""); }
})();
