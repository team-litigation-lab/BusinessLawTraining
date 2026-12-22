/* ============================================================
   🖥 The Legal Desk: the Business Law Practice Lab, played on the firm's workstation.

   Every Practice Lab activity opens on Ashford Business Law Group's desk, the way the work arrives on a real one:
     • the attorney's assignment comes in Chat (the left of the task panel);
     • each exhibit opens in the app it lives in: 📧 Mail (an email), 🗂 Matter File (intake notes, logs, task boards),
       🏛 State Business Portal (a name, entity or UCC search, a filing notice), ⚖ Court Portal (a court notice or page),
       💬 Messages (a client's text) and 📄 Documents (agreements, drafts, ledgers, cap tables);
     • the screen, as the LSH Settlement and Liens labs lay it out: the activity's title centred over its pills
       (🎯 Activity a of N, Task k of n, Score so far), then 📁 the Case file on the left (the assignment and every
       exhibit as papers; a click opens one on the desk) and the Legal Desk on the right, a website in a browser window
       (its menu of apps, what is open, and 🎯 Your move under it, where each answer gets its feedback).
   🗂 The Filing Desk (js/bl-filing.js) puts a filing on the desk: its "form" steps open a mock filing portal in the
   Legal Desk's window, field by field, with the 📁 Case file beside it to work from.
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

/* ---------- the desk's frame: the panel head, the 📁 Case file and the Legal Desk's browser window ---------- */
const deskOf = (sim) => sim.desk || {};
const attyShort = (d) => String(d.atty || "the attorney");
const clientOf = (d) => String(d.client || "").split(/[,(]/)[0];
const HOST = { chat: "chat", mail: "mail/inbox", matter: "matter-file", portal: "state-portal/search", court: "court-portal/case", text: "messages", docs: "documents", phone: "phone/line-2", calendar: "calendar" };
const CHAN = { email: "mail", phone: "phone", chat: "chat", text: "text", calendar: "calendar", portal: "portal" };
const view = {};   // module id -> { si, ex: the exhibit shown, cs: the case file's scroll }

// the activity's title, centred, and its pills (🎯 Activity a of N ●●○ Task k of n · Score so far)
function head(sim, pills){
  return `<div class="bd-head"><h2>${E(sim.scenarios[0].title || sim.title)}</h2>${pills ? `<div class="bd-pills">${pills}</div>` : ""}</div>`;
}
function dots(n, k){ return `<span class="bd-dots" aria-hidden="true">${Array.from({ length: n }, (x, i) => `<i class="${i < k ? "done" : i === k ? "on" : ""}"></i>`).join("")}</span>`; }
function actPill(sim, extra){
  const d = deskOf(sim), sc = sim.scenarios[0];
  if(d.act == null) return `<span class="bd-pill">🎯 ${E(sim.title)}${extra || ""}</span>`;
  return `<span class="bd-pill">${sc.live ? "▶ Live Shift" : d.filing ? `🗂 Filing ${d.act + 1} of ${d.acts}` : `🎯 Activity ${d.act + 1} of ${d.acts}`} ${dots(d.of, d.act)}${extra || ""}</span>`;
}
// the Legal Desk, as a website in a browser window: the address bar, the training banner, the site's header, its
// left-hand menu (one entry per app), what is open, and 🎯 Your move under it
function site(sim, app, nav, title, body, move, full, form){
  const d = deskOf(sim);
  return `<section class="bd-site${form ? " bd-site-form" : ""}" aria-label="Legal Desk">
    <div class="bd-site-bar"><i></i><i></i><i></i><span class="bd-site-url">🔒 https://${form ? E(form) : "legaldesk.lsh-training.example/" + (HOST[app] || "home")}</span></div>
    <div class="bd-site-sim">🧪 Training simulation · Not a real firm system · Nothing you enter is sent anywhere</div>
    <div class="bd-site-h"><span class="bd-site-logo">LSH</span><div class="bd-site-n"><b>Legal Desk</b><small>${E(d.firm || "")} · ${E(clientOf(d))}</small></div><span class="bd-site-user">👤 Legal Assistant · training account</span></div>
    <div class="bd-site-b">${nav}<div class="bd-site-main">
      <div class="bd-site-view bd-fit" data-full="${E(full || "Read it in full in the 📁 Case file")}"><div><h4 class="bd-view-h">${APPS[app].icon} ${E(title)}</h4>${body}</div></div>
      <div class="bd-move bd-fit"><div class="bd-q">${move}</div></div>
    </div></div></section>`;
}
function siteNav(apps, active, mid){
  return `<nav class="bd-snav" aria-label="Apps">${Object.keys(APPS).filter((k) => apps.includes(k) || !["phone", "calendar"].includes(k)).map((k) => {
    const a = APPS[k], has = apps.includes(k);
    return `<button type="button" class="${k === active ? "on" : ""}${has ? " has" : ""}" ${has && mid ? `onclick="CSDesk.openApp('${mid}','${k}')"` : "disabled"}>${a.icon} ${E(a.name)}</button>`;
  }).join("")}</nav>`;
}
function attyBubble(sim, text, time){
  const d = deskOf(sim);
  return `<div class="bd-chat"><div class="bd-av">VA</div><div><div class="bd-chat-h"><b>${E(attyShort(d))}</b> <span>${E(time || "8:58 AM")}</span></div><div class="bd-chat-b">${E(text)}</div></div></div>`;
}
// 📁 the Case file: the attorney's assignment and every exhibit, as papers on the desk; a click opens one in its app
function caseFile(sim, sc, exs, shown, id, appOfX){
  const v = view[id] || {};
  const chips = exs.map((x, i) => `<button type="button" class="${i === shown ? "on" : ""}" onclick="CSDesk.show('${id}',${i})">${APPS[appOfX(x)].icon} ${x.chat ? "Assignment" : E((exNum(x.label) ? "Ex. " + exNum(x.label) + " · " : "") + shortLabel(x.label))}</button>`).join("");
  const docs = exs.map((x, i) => `<article class="bd-doc${i === shown ? " on" : ""}" data-i="${i}">
      <button type="button" class="bd-doc-h" onclick="CSDesk.show('${id}',${i})"><span>${x.chat ? "From " + E(attyShort(deskOf(sim))) : "Exhibit"}</span><b>${x.chat ? "The assignment" : E(shortLabel(x.label))}</b><i>${i === shown ? "open on the desk" : "open ↗"}</i></button>
      <div class="bd-doc-b">${x.chat ? `<p class="bd-pre">${E(sc.task)}</p>` : exhibitBody(x, appOfX(x))}</div></article>`).join("");
  return `<section class="bd-case" aria-label="Case file"><div class="bd-case-h">📁 Case file <span>${E(clientOf(deskOf(sim)))} · ${E(sc.title)}</span></div>
    <div class="bd-case-tabs">${chips}</div>
    <div class="bd-case-b" data-id="${id}" data-cs="${v.cs || 0}" onscroll="CSDesk.cs('${id}',this.scrollTop)">${docs}</div></section>`;
}

/* ---------- the three screens ---------- */
function intro(m, sim, all, prev){
  const d = deskOf(sim);
  if(d.act != null){   // one activity of the lab (js/bl-lab.js): the LSH Academy skill-activity brief, then sign in to the desk
    const sc = sim.scenarios[0], ex = sc.exhibits || [], M = (x) => `<code class="ax-m">${E(x)}</code>`;
    const todo = d.filing
      ? [`Read the 📁 Case file first: ${ex.map((x) => M(shortLabel(x.label))).join(" · ") || "the attorney's message"}. Every answer comes from it.`, `Fill in each screen field by field (${M(sc.steps.length + " tasks")}). Each field is graded when you save it, with the reason for any miss.`, `Nothing is filed or sent: your work goes to ${E(attyShort(d))} for review. Each decision is a gate: one wrong call keeps the filing below the pass mark of ${M("80")}. Your best run counts.`]
      : sc.live
      ? [`Read the shift rules: ${(sc.rules || []).length} rules for the morning.`, `${M(sc.steps.length + " events")} arrive one at a time, each on its own clock: make the call, then write the reply.`, `Scored on the call ${M("60")}, the reply's key points ${M("30")} and being in time ${M("10")}; pass mark ${M("80")}.`]
      : [`Read the 📁 Case file first: ${ex.map((x) => M(String(x.label || "").replace(/^Exhibit\s*/i, "Ex. "))).join(" · ") || "the attorney's message"}.`, `Work the ${M(sc.steps.length + " tasks")} in order on the Legal Desk. Each one is graded as you go, out of ${M("100")}.`, `Pass mark ${M("80")}. Your best run counts: run it again to lift it.`];
    const handout = (window.LN_COURSE.days.find((x) => x.day === d.day) || {}).modules, hf = handout && handout.find((x) => x.kind === "files");
    const hlink = hf && (hf.items ? (hf.items[0] || {}).link : hf.link);
    const pills = actPill(sim, ` <b>${sc.live ? `${sc.steps.length} events` : `${sc.steps.length} tasks`}</b>`) + `<span class="bd-pill">${prev ? `Your best: ${prev.best}` : "Not started"}</span>`;
    return `<div class="bd-desk bd-intro">${head(sim, pills)}<div class="bd-intro-b bd-fit"><div class="bd-login ax-brief">
      <div class="ax-bhead"><div class="ax-bh-t"><span class="ax-badge">${sc.live ? "Live Shift" : d.filing ? "Filing Desk" : "Skill Activity"}</span>
        <p class="ax-btask">📝 Your Task · ${sc.live ? "the next morning on the same file" : `${d.filing ? "Filing" : "Activity"} ${d.act + 1} of ${d.acts} · about ${sc.minutes || 10} minutes`}</p></div>
        <button type="button" class="ax-tips" onclick="BLA.tips(${sc.live ? "true" : "false"})">💡 Tips</button></div>
      <div class="ax-case"><span class="ax-case-ic" aria-hidden="true">📁</span><div><b>Your Case · ${E(clientOf(d))}</b><p>${E(sc.task)}</p></div></div>
      <h4 class="ax-todo-h">What to do</h4>
      <ol class="ax-todo">${todo.map((t, k) => `<li><i>${k + 1}</i><span>${t}</span></li>`).join("")}</ol>
      ${prev ? `<p class="bd-meta">Your best so far: <b>${prev.best}</b> (${prev.runs} run${prev.runs === 1 ? "" : "s"})</p>` : ""}
      <div class="ax-bact">
        <button class="btn btn-primary" type="button" onclick="CSPractice.start('${m.id}')">${sc.live ? "▶ Start the shift" : d.filing ? "🏛 Open the filing portal →" : "🖥 Sign in to the Legal Desk →"}</button>
        ${ex.length ? `<button class="btn ax-navy" type="button" onclick="BLA.caseFiles('${m.id}')">📁 Case Files</button>` : ""}
        ${hlink ? `<a class="btn ax-navy" href="${E(hlink)}" target="_blank" rel="noopener">📄 Day ${d.day} Handouts ↗</a>` : ""}
      </div></div></div></div>`;
  }
  const acts = sim.scenarios.filter((s) => !s.live).length, live = sim.scenarios.find((s) => s.live);
  return `<div class="bd-desk bd-intro">${head(sim, "")}
    <div class="bd-intro-b bd-fit">
      <div class="bd-login"><div class="bd-login-logo">⚖</div><h3>${E(d.firm)}</h3><p class="bd-login-sub">Legal Desk · sign-in for the ${E(d.role || "legal assistant")}</p>
        <p>${E(sim.intro)}</p>
        <ul class="bd-plan">${sim.scenarios.map((s, i) => `<li>${s.live ? "▶" : `<b>${i + 1}</b>`} ${E(s.title)} <span>${s.live ? `${s.steps.length} live events` : `about ${s.minutes || 10} min`}</span></li>`).join("")}</ul>
        <p class="bd-meta">${acts} activities${live ? " + the Live Shift" : ""} · ${all.length} tasks · scored out of 100 · pass mark 80${prev ? ` · your best so far: <b>${prev.best}</b>` : ""}</p>
        <button class="btn btn-primary" type="button" onclick="CSPractice.start('${m.id}')">Sign in to the desk →</button></div>
    </div></div>`;
}

function step(m, sim, r, all, cur, sc, st, inner, score){
  const id = m.id, d = deskOf(sim), k = cur.k;
  const pills = (timer) => actPill(sim, ` ${sc.live ? "Event" : "Task"} ${k + 1} of ${sc.steps.length}`) + `<span class="bd-pill bd-pill-s">Score so far: <b>${score}</b></span>${timer || ""}`;
  if(st.t === "event") return eventStep(m, sim, r, sc, st, inner, pills);
  if(st.t === "form") return formStep(m, sim, r, cur, sc, st, inner, pills);
  // the attorney's assignment comes first (💬 Chat), then each exhibit, in the app it lives in
  const exs = [{ label: "Assignment from " + attyShort(d), chat: true }].concat(sc.exhibits || []), v = view[id] || (view[id] = { si: -1 });
  if(v.si !== cur.si){ v.si = cur.si; v.ex = 0; v.cs = 0; }
  const appOfX = (x) => x.chat ? "chat" : appOf(x);
  const apps = [...new Set(exs.map(appOfX))];
  const ex = exs[v.ex] || exs[0], app = appOfX(ex);
  const body = ex.chat ? `<div class="bd-chatwin">${attyBubble(sim, sc.task, "8:58 AM")}${exs.length > 1 ? `<p class="bd-meta">📎 ${exs.length - 1} exhibit${exs.length > 2 ? "s" : ""} in the 📁 Case file: open ${exs.length > 2 ? "each" : "it"} on the desk from there or from the menu.</p>` : ""}</div>` : exhibitBody(ex, app);
  const move = `<div class="bd-q-h">🎯 Your move</div>${st.who ? `<div class="px-line"><span class="px-who">${E(st.who)}</span><span class="px-say">${E(st.line)}</span></div>` : ""}<p class="px-q">${E(st.q)}</p>${inner}`;
  return `<div class="bd-desk">${head(sim, pills())}
    <div class="bd-body">${caseFile(sim, sc, exs, v.ex, id, appOfX)}
      ${site(sim, app, siteNav(apps, app, id), ex.chat ? "Chat · " + attyShort(d) : shortLabel(ex.label), body, move)}
    </div></div>`;
}

// 🏛 a filing screen: the portal takes the whole window (the form, then the Save button); the 📁 Case file stays beside it
function formStep(m, sim, r, cur, sc, st, inner, pills){
  const id = m.id, d = deskOf(sim), exs = [{ label: "Assignment from " + attyShort(d), chat: true }].concat(sc.exhibits || []), v = view[id] || (view[id] = { si: -1 });
  if(v.si !== cur.si){ v.si = cur.si; v.ex = 0; v.cs = 0; }
  const appOfX = (x) => x.chat ? "chat" : appOf(x);
  const ICONS = [[/calendar/, "📅"], [/court|e-?fil/, "⚖️"], [/e-?signature/, "✍️"], [/conflict/, "🔎"], [/ledger|stock|share/, "📒"], [/checklist|tracker/, "✅"], [/document|letter|dms|matter/, "📄"], [/legal desk/, "🗂"]];
  const pn = String(st.portal || "").toLowerCase(), hit = ICONS.find(([re]) => re.test(pn)), icon = hit ? hit[1] : "🏛";   // the portal's kind: a state office keeps 🏛
  const move = `<div class="bd-q-h">${icon} ${E(st.portal || "Filing portal")}</div><p class="px-q">${E(st.q)}</p>${inner}`;
  return `<div class="bd-desk">${head(sim, pills())}
    <div class="bd-body">${caseFile(sim, sc, exs, v.ex, id, appOfX)}
      ${site(sim, "portal", siteNav(["portal"], "portal", ""), st.portal || "Filing portal", "", move, "", st.host || "filing-portal.training.example/forms")}
    </div></div>`;
}
function eventStep(m, sim, r, sc, st, inner, pills){
  const id = m.id;
  if(!r.t0) r.t0 = Date.now();
  const app = CHAN[st.channel] || "mail";
  const timer = r.answered ? "" : `<span class="bd-timer" id="bd-timer-${id}" data-end="${r.t0 + (st.minutes || 3) * 60000}">⏱ --:--</span>`;
  let body;
  if(app === "phone") body = `<div class="bd-call"><div class="bd-call-h"><span class="bd-ring">📞</span><div><b>${E(st.from)}</b><small>Incoming call · ${E(st.at)} · ${E(st.subject)}</small></div></div>
      <div class="bd-transcript">${st.body.map((x) => `<p>${E(x)}</p>`).join("")}</div></div>`;
  else if(app === "chat") body = `<div class="bd-texts">${st.body.map((x) => `<div class="bd-bubble in"><b>${E(String(st.from).split("·")[0])}</b> ${E(x)}</div>`).join("")}</div>`;
  else if(app === "text") body = `<div class="bd-texts"><div class="bd-bubble meta">${E(st.from)} · ${E(st.at)}</div>${st.body.map((x) => `<div class="bd-bubble in">${E(x)}</div>`).join("")}</div>`;
  else if(app === "calendar") body = `<div class="bd-alert"><div class="bd-alert-h">📅 ${E(st.subject)}</div><div class="bd-mail-h"><div><b>When:</b> ${E(st.at)}</div><div><b>From:</b> ${E(st.from)}</div></div>${st.body.map((x) => `<p>${E(x)}</p>`).join("")}</div>`;
  else if(app === "portal") body = `<div class="bd-page"><div class="bd-mail-subj">${E(st.subject)}</div><p class="bd-meta">${E(st.from)} · ${E(st.at)}</p>${st.body.map((x) => `<p>${E(x)}</p>`).join("")}</div>`;
  else body = `<div class="bd-mail"><div class="bd-mail-h"><div class="bd-mail-subj">${E(st.subject)}</div><div><b>From:</b> ${E(st.from)}</div><div><b>To:</b> Legal Assistant</div><div><b>Received:</b> ${E(st.at)}</div></div><div class="bd-pre">${E(st.body.join("\n"))}</div></div>`;
  const first = window.CSPractice.steps(sim).findIndex((x) => x.st === sc.steps[0]), at = r.at - first;
  const feed = sc.steps.map((e, i) => { const s = i < at ? "done" : i === at ? "now" : "next";
    return `<li class="${s}">${s === "next" ? "🔒" : APPS[CHAN[e.channel] || "mail"].icon} <b>${E(e.at)}</b> ${s === "next" ? "…" : E(e.subject)}${s === "now" ? `<div class="bd-ev">${body}</div>` : ""}</li>`; }).join("");
  const left = `<section class="bd-case bd-feed" aria-label="Incoming"><div class="bd-case-h">📥 Incoming <span>${E(clientOf(deskOf(sim)))} · the next morning</span></div>
    <div class="bd-case-b bd-feed-b"><ol>${feed}</ol><div class="bd-rules"><b>📋 Desk rules</b><ul>${(sc.rules || []).map((x) => `<li>${E(x)}</li>`).join("")}</ul></div></div></section>`;
  const move = `<div class="bd-q-h">⚡ Your move</div><p class="px-q">${E(st.q)}</p>${inner}`;
  return `<div class="bd-desk bd-live">${head(sim, pills(timer))}
    <div class="bd-body">${left}${site(sim, app, siteNav([app], app, ""), `${APPS[app].name} · ${st.at}`, body, move, "Read it in full in 📥 Incoming")}</div></div>`;
}

function done(m, sim, r, s, prev){
  const pass = s >= 80, d = deskOf(sim);
  if(window.BLLab) window.BLLab.rollUp(m.id);
  const nextBtn = d.act != null && d.act < d.of - 1 ? `<button class="btn btn-primary" type="button" onclick="BLLab.next(${d.day})">Next: ${d.filing ? `Filing ${d.act + 2}` : d.act + 1 >= d.acts ? "▶ the Live Shift" : `Activity ${d.act + 2}`} →</button>` : "";
  return `<div class="bd-desk bd-intro">${head(sim, actPill(sim) + `<span class="bd-pill bd-pill-s">Score: <b>${s}</b>/100</span>`)}<div class="bd-intro-b bd-fit"><div class="bd-login">
    <div class="bd-login-logo">${pass ? "🏆" : "📋"}</div><h3>${E(sim.title)}: ${s}/100</h3>
    <p>${pass && d.filing ? `Ready for ${E(attyShort(d))}'s review.` : pass ? `Shift complete. ${E(attyShort(d))} would trust you with this file.` : d.filing && r.got.some((g) => g && g[2]) ? `Not ready: a decision on this filing went the wrong way. That stops a draft, however well the fields are filled in, so the score stops at 79. Go back over the feedback, then run it again.` : "Go back over the feedback on each task, then run the desk again: aim for 80 or more."}${prev ? ` Your best: <b>${prev.best}</b> (${prev.runs} run${prev.runs === 1 ? "" : "s"}).` : ""}</p>
    <div class="bd-done-btns"><button class="btn btn-ghost" type="button" onclick="CSPractice.reset('${m.id}')">↻ Run it again</button>${nextBtn}</div></div></div></div>`;
}

/* ---------- one screen: fit each pane to its room ---------- */
function fitAll(){
  const room = ROOM();
  document.querySelectorAll(".stage-module .px-box, .lab-main .px-box").forEach((box) => {
    const desk = box.querySelector(".bd-desk");
    if(desk){ desk.querySelectorAll(".bd-fit:not(.bd-site-view)").forEach((f) => fit(f, room, null, f.classList.contains("bd-move") ? (f.closest(".bd-site-form") ? 0.7 : 0.5) : 0.55));   // a filing form stays readable (70%) and scrolls past that   // 🎯 the move may go a step smaller, so a long answer's last lines stay whole
      // what is open on the desk is a preview: scaled to 80% at the least, then faded at the foot (it is whole in 📁 the Case file)
      desk.querySelectorAll(".bd-site-view").forEach((f) => { fit(f, room, null, 0.8); f.classList.toggle("bd-clip", room && f.scrollHeight > f.clientHeight + 1); });
      // 📁 the Case file scrolls (a stack of papers); it keeps its place across redraws, or brings the open paper into view
      desk.querySelectorAll(".bd-case-b[data-id]").forEach((c) => { const v = view[c.dataset.id] || {};
        if(v.jump){ v.jump = false; const on = c.querySelector(".bd-doc.on"); c.scrollTop = on ? on.offsetTop - c.offsetTop - 4 : 0; v.cs = c.scrollTop; }
        else if(Math.abs(c.scrollTop - (v.cs || 0)) > 1) c.scrollTop = v.cs || 0; });
      return; }
    const body = box.closest(".stage-body"); if(body) fit(body, room, [box]);   // the Knowledge Check
  });
  document.querySelectorAll(".lab-acts, .lab-col").forEach((f) => fit(f, room));
  document.querySelectorAll(".stage .ag-list, .stage .ag-focus").forEach((f) => fit(f, room));   // the Training Agenda's two panes
  document.querySelectorAll(".stage-module .stage-body:has(> .tools-grid), .stage-module .stage-body:has(> .tools-wrap), .stage .stage-body:has(> .done-box)").forEach((b) => fit(b, room));   // and the Day Complete wrap-up
}
// A pane keeps its size; what is in it scales down (CSS zoom on its contents) until nothing overflows. Never below 55%.
function fit(pane, room, kids, floor){
  kids = kids || [...pane.children]; floor = floor || 0.55;
  kids.forEach((k) => (k.style.zoom = ""));
  pane.scrollTop = 0;
  if(!room) return;
  const over = () => pane.scrollHeight > pane.clientHeight + 1;
  let z = 1;
  while(over() && z > floor){ z = Math.round((z - 0.03) * 100) / 100; kids.forEach((k) => (k.style.zoom = z)); }
  pane.scrollTop = 0;   // a pane never scrolls: redraw's scrollIntoView must not leave it scrolled
  // ...unless it still overflows at the smallest size: then it scrolls, so nothing (a Next button) is out of reach
  pane.classList.toggle("bd-scroll", over());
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
.stage-module .px-box:has(.bd-desk){flex:1 1 auto;min-height:0;display:flex;flex-direction:column;}
.bd-desk .px-q{font-size:16px !important;font-weight:800 !important;line-height:1.35 !important;color:#0F172A !important;text-align:center;}
.bd-desk .px-opt{font-size:14.5px !important;font-weight:700 !important;line-height:1.3 !important;text-align:center !important;}
.bd-desk .px-fb,.bd-desk .px-order,.bd-desk .px-order li,.bd-desk .px-meta,.bd-desk .px-kp,.bd-desk .px-sent p,.bd-desk .px-back p,.bd-desk .px-model p{font-size:14px !important;line-height:1.35 !important;font-weight:600 !important;}
.bd-desk .px-should{font-size:12.5px !important;}
.bd-done-btns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;}
/* the panel: title and pills, then the two cards */
.bd-desk{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;gap:8px;color:#0F172A;}
.bd-head{flex:0 0 auto;display:flex;flex-direction:column;align-items:center;gap:5px;text-align:center;}
html:root body .bd-head h2{margin:0;font:800 clamp(19px,1.1vw + 8px,26px)/1.15 'League Spartan','Plus Jakarta Sans',sans-serif !important;color:#0F172A !important;}
.bd-pills{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;}
.bd-pill{display:inline-flex;align-items:center;gap:7px;background:#fff;border:1px solid #CBD5E1;border-radius:9999px;padding:3px 12px;font:800 12.5px 'JetBrains Mono',ui-monospace,monospace;color:#0F172A;box-shadow:0 2px 6px -3px rgba(15,23,42,.25);}
.bd-pill b{color:#B45309;} .bd-pill-s b{color:#0F172A;}
.bd-dots{display:inline-flex;gap:3px;} .bd-dots i{width:8px;height:8px;border-radius:50%;background:#CBD5E1;} .bd-dots i.done{background:#10B981;} .bd-dots i.on{background:#EF4444;box-shadow:0 0 0 2px rgba(239,68,68,.25);}
.bd-timer{display:inline-flex;align-items:center;background:#10B981;color:#fff;border-radius:9999px;padding:3px 12px;font:800 12.5px 'JetBrains Mono',ui-monospace,monospace;}
.bd-timer.soon{background:#D97706;} .bd-timer.late{background:#B91C1C;}
.bd-body{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:10px;}
/* 📁 the Case file */
.bd-case{min-height:0;display:flex;flex-direction:column;background:#fff;border:1px solid #CBD5E1;border-radius:12px;overflow:hidden;box-shadow:0 8px 22px -14px rgba(15,23,42,.45);}
.bd-case-h{flex:0 0 auto;background:#0F172A;color:#fff;font-weight:800;font-size:13px;padding:7px 12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.bd-case-h span{color:#FBBF24;font-weight:700;margin-left:6px;}
.bd-case-tabs{flex:0 0 auto;display:flex;gap:5px;flex-wrap:wrap;padding:7px 8px;border-bottom:1px solid #E2E8F0;background:#F8FAFC;}
.bd-case-tabs button{font:inherit;font-size:11.5px;font-weight:800;padding:3px 9px;border-radius:9999px;border:1px solid #CBD5E1;background:#fff;color:#1E293B;cursor:pointer;max-width:26ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.bd-case-tabs button.on{background:#0F172A;color:#FBBF24;border-color:#0F172A;}
.bd-case-b{flex:1 1 auto;min-height:0;overflow-y:auto;padding:8px;display:flex;flex-direction:column;gap:8px;background:#F1F5F9;scrollbar-width:thin;}
.bd-doc{background:#fff;border:1px solid #CBD5E1;border-radius:8px;overflow:hidden;flex:0 0 auto;}
.bd-doc.on{border:2px solid #2563EB;box-shadow:0 0 0 3px rgba(37,99,235,.12);}
.bd-doc-h{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:flex;align-items:baseline;gap:6px;padding:5px 9px;background:#F8FAFC;border-bottom:1px solid #E2E8F0;font-size:12px;}
.bd-doc-h span{font-weight:800;color:#64748B;text-transform:uppercase;letter-spacing:.06em;font-size:10.5px;} .bd-doc-h b{color:#0F172A;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.bd-doc-h i{font-style:normal;font-weight:800;color:#2563EB;font-size:11px;white-space:nowrap;} .bd-doc.on .bd-doc-h{background:#EFF6FF;}
.bd-doc-b{padding:8px 10px;font-size:12.5px;}
.bd-doc-b .bd-pre{font-size:12.5px;line-height:1.45;} .bd-doc-b .bd-mail-subj{font-size:14px;} .bd-doc-b .bd-mail-h{font-size:12px;}
.bd-doc-b .bd-paper{box-shadow:none;padding:4px 6px;} .bd-doc-b .bd-bubble{font-size:12.5px;}
/* the Legal Desk, a website in a browser window */
.bd-site{min-height:0;display:flex;flex-direction:column;background:#fff;border:1px solid #CBD5E1;border-radius:12px;overflow:hidden;box-shadow:0 8px 22px -14px rgba(15,23,42,.45);}
.bd-site-bar{flex:0 0 auto;display:flex;align-items:center;gap:6px;padding:6px 10px;background:#F1F5F9;border-bottom:1px solid #E2E8F0;}
.bd-site-bar i{width:10px;height:10px;border-radius:50%;background:#EF4444;} .bd-site-bar i:nth-child(2){background:#F59E0B;} .bd-site-bar i:nth-child(3){background:#10B981;}
.bd-site-url{margin-left:6px;flex:1;min-width:0;background:#fff;border:1px solid #E2E8F0;border-radius:9999px;padding:2px 12px;font:600 11.5px 'JetBrains Mono',ui-monospace,monospace;color:#334155;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.bd-site-sim{flex:0 0 auto;background:#FEF3C7;color:#78350F;font-size:11.5px;font-weight:800;padding:3px 12px;border-bottom:1px solid #FDE68A;}
.bd-site-h{flex:0 0 auto;display:flex;align-items:center;gap:10px;padding:7px 12px;background:linear-gradient(90deg,#0F172A,#1E3A8A);color:#fff;}
.bd-site-logo{background:#fff;color:#0F172A;font-weight:900;font-size:13px;border-radius:6px;padding:4px 7px;letter-spacing:.04em;}
.bd-site-n{display:flex;flex-direction:column;line-height:1.15;min-width:0;} .bd-site-n b{font-size:14px;letter-spacing:.06em;text-transform:uppercase;} .bd-site-n small{font-size:11px;color:#CBD5E1;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.bd-site-user{margin-left:auto;font-size:11.5px;font-weight:700;color:#E2E8F0;white-space:nowrap;}
.bd-site-b{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:118px minmax(0,1fr);}
.bd-snav{display:flex;flex-direction:column;gap:3px;padding:8px 6px;background:#F8FAFC;border-right:1px solid #E2E8F0;overflow:hidden;}
.bd-snav button{font:inherit;text-align:left;font-size:12px;font-weight:700;padding:5px 8px;border-radius:6px;border:none;background:transparent;color:#94A3B8;cursor:default;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.bd-snav button.has{color:#1E293B;cursor:pointer;} .bd-snav button.has:hover{background:#E2E8F0;}
.bd-snav button.on{background:#1E3A8A;color:#fff;}
.bd-site-main{min-height:0;display:flex;flex-direction:column;padding:8px 12px;gap:6px;}
.bd-site-view{flex:1 1 0;min-height:48px;overflow:hidden;position:relative;}
.bd-site-view.bd-clip::after{content:attr(data-full);position:absolute;left:0;right:0;bottom:0;padding:22px 0 2px;text-align:center;font-size:11.5px;font-weight:800;color:#1E3A8A;background:linear-gradient(rgba(255,255,255,0),#fff 70%);}
.bd-view-h{margin:0 0 6px;padding-bottom:4px;border-bottom:2px solid #0F172A;font-size:14px;font-weight:800;color:#1E3A8A;}
.bd-move{flex:0 1 auto;max-height:calc(100% - 54px);min-height:0;overflow:hidden;}
/* once a task is answered on a short screen, the move takes the whole pane: the preview above it steps aside for the feedback and Next */
.bd-site-form .bd-site-view{display:none;} .bd-site-form .bd-move{flex:1 1 auto;max-height:100%;}
.bd-site-form .bd-snav,.bd-site-form .bd-site-h{display:none;} .bd-site-form .bd-site-b{grid-template-columns:minmax(0,1fr) !important;} @media (min-width:1001px) and (min-height:480px){ .bd-body:has(.bd-site-form){grid-template-columns:minmax(0,.72fr) minmax(0,1.5fr);} }
.pf{display:flex;flex-direction:column;gap:4px;border:1px solid #CBD5E1;border-radius:10px;background:#fff;padding:8px 12px;margin:2px 0 6px;}
.pf-head{display:flex;flex-direction:column;border-bottom:2px solid #1E3A8A;padding-bottom:4px;} .pf-head b{font-size:15px;color:#0F172A;} .pf-head small{font-size:12px;color:#475569;font-weight:700;}
.pf-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4px 14px;align-items:start;}
.pf-sec{grid-column:1 / -1;font-size:11.5px;font-weight:900;letter-spacing:.1em;text-transform:uppercase;color:#1E3A8A;margin-top:4px;}
.pf-row{display:flex;flex-direction:column;gap:3px;min-width:0;} .pf-row.pf-wide{grid-column:1 / -1;}
.pf-l{font-size:13px;font-weight:700;color:#0F172A;} .pf-l i{color:#B91C1C;font-style:normal;}
.pf-c{display:flex;flex-direction:column;gap:4px;min-width:0;}
.pf-c input:not([type]),.pf-c select{font:inherit;font-size:14px;padding:5px 9px;border:1.5px solid #94A3B8;border-radius:7px;background:#fff;color:#0F172A;width:100%;}
.pf-c input:not([type]):focus,.pf-c select:focus{outline:none;border-color:#1E3A8A;box-shadow:0 0 0 3px rgba(30,58,138,.18);}
.pf-c input:disabled,.pf-c select:disabled{background:#F1F5F9;color:#0F172A;opacity:1;}
.pf-opts{display:flex;flex-wrap:wrap;gap:3px 16px;} .pf-opts label{display:flex;align-items:flex-start;gap:6px;font-size:13.5px;color:#0F172A;cursor:pointer;}
.pf-opts input{margin-top:3px;accent-color:#1E3A8A;}
.pf-row.ok .pf-c input:not([type]),.pf-row.ok .pf-c select{border-color:#10B981;background:#ECFDF5;} .pf-row.bad .pf-c input:not([type]),.pf-row.bad .pf-c select{border-color:#DC2626;}
.pf-row.ok .pf-l{color:#047857;} .pf-row.bad .pf-l{color:#B91C1C;}
.pf-c .px-fb{margin:0;font-size:12.5px;padding:4px 8px;}
.pf-submit{display:flex;align-items:center;justify-content:space-between;gap:10px;} .pf-submit span{font-size:12px;color:#64748B;font-weight:700;}
@media (max-width:700px){ .pf-grid{grid-template-columns:minmax(0,1fr);} }
.pf-sum{font-weight:800;color:#0F172A;margin:2px 0 6px;}
/* a short laptop screen (720-800px high): the same form, tighter, so it scales down less and stays readable */
@media (min-width:701px) and (max-height:800px){
  .bd-site-form .bd-site-sim{padding-top:2px;padding-bottom:2px;font-size:11.5px;}
  .bd-site-form .pf{gap:2px;padding:6px 10px;} .bd-site-form .pf-head{padding-bottom:2px;}
  .bd-site-form .pf-grid{gap:2px 12px;} .bd-site-form .pf-row{gap:1px;} .bd-site-form .pf-sec{margin-top:2px;}
  .bd-site-form .pf-c input:not([type]),.bd-site-form .pf-c select{padding:3px 8px;}
  .bd-site-form .pf-opts{gap:1px 14px;} .bd-site-form .pf-c .px-fb{padding:2px 7px;line-height:1.3;}
}
@media (max-height:800px){ .bd-site-main:has(.bd-move .px-next) .bd-site-view{display:none;} .bd-site-main:has(.bd-move .px-next) .bd-move{max-height:100%;flex:1 1 auto;}
  /* ...and of the answered options only yours and the right one stay (the others are settled) */
  .bd-move .px-opts:has(.px-opt[disabled]) .px-opt:not(.ok):not(.bad){display:none;} }
.bd-fit.bd-scroll,.lab-acts.bd-scroll,.lab-col.bd-scroll,.stage-body.bd-scroll{overflow-y:auto !important;}
.bd-login .ax-m{white-space:normal;overflow-wrap:anywhere;}   /* a long exhibit name wraps (a phone never scrolls sideways) */
@media (max-width:1000px){ .pf-opts label{min-height:28px;align-items:center;} .pf-opts input{margin-top:0;} }   /* tap targets on a phone or tablet */
.bd-q{border:1px solid #E2E8F0;border-radius:10px;padding:8px 10px;background:#F8FAFC;}
.bd-q-h{font-size:11.5px;font-weight:900;letter-spacing:.1em;text-transform:uppercase;color:#DC2626;margin-bottom:3px;}
.bd-q .px-q{margin:0 0 7px;}
.bd-q .px-opts{gap:6px !important;}
.bd-q .px-opt{padding:6px 12px;min-height:34px;background:#fff;border:1px solid #CBD5E1;border-radius:8px;}
.bd-pre{white-space:pre-wrap;font-size:14px;line-height:1.5;font-weight:600;}
.bd-mail-h{border-bottom:1px solid #E2E8F0;padding-bottom:6px;margin-bottom:8px;font-size:13px;color:#334155;font-weight:600;}
.bd-mail-subj{font-size:16px;font-weight:900;color:#0F172A;margin-bottom:4px;}
.bd-browser{border:1px solid #E2E8F0;border-radius:8px;overflow:hidden;}
.bd-url{background:#F1F5F9;padding:4px 10px;font-size:11.5px;color:#334155;font-family:'JetBrains Mono',ui-monospace,monospace;border-bottom:1px solid #E2E8F0;}
.bd-page{padding:8px 10px;}
.bd-matter{background:#FFFBEB;border-left:4px solid #F59E0B;padding:8px 12px;border-radius:6px;}
.bd-paper{background:#fff;padding:10px 14px;border-radius:4px;font-family:Georgia,"Times New Roman",serif;}
.bd-paper .bd-pre{font-weight:500;}
.bd-texts{display:flex;flex-direction:column;gap:6px;}
.bd-bubble{align-self:flex-start;max-width:90%;background:#E0E7FF;border-radius:14px 14px 14px 4px;padding:7px 11px;font-size:14px;font-weight:600;}
.bd-bubble.meta{align-self:center;background:none;color:#64748B;font-size:12px;padding:0;}
.bd-chatwin{display:flex;flex-direction:column;gap:8px;}
.bd-chat{display:flex;gap:8px;align-items:flex-start;}
.bd-av{flex:0 0 32px;height:32px;border-radius:50%;background:#0F172A;color:#FBBF24;font-weight:900;font-size:12px;display:grid;place-items:center;}
.bd-chat-h{font-size:12.5px;color:#475569;} .bd-chat-h b{color:#0F172A;}
.bd-chat-b{background:#F1F5F9;border-radius:4px 14px 14px 14px;padding:7px 11px;font-size:14.5px;font-weight:600;line-height:1.45;}
.bd-feed-b ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:5px;font-size:12.5px;}
.bd-feed-b ol > li{padding:6px 8px;border-radius:8px;background:#fff;border:1px solid #E2E8F0;line-height:1.3;}
.bd-feed-b ol > li.now{background:#FFFBEB;border-color:#F59E0B;box-shadow:inset 3px 0 0 #F59E0B;font-weight:800;} .bd-feed-b ol > li.done{opacity:.6;} .bd-feed-b ol > li.next{color:#94A3B8;}
.bd-ev{margin-top:6px;font-weight:600;background:#fff;border-radius:8px;padding:6px 8px;border:1px solid #FDE68A;} .bd-ev .bd-pre,.bd-ev p,.bd-ev .bd-bubble,.bd-ev .bd-transcript p{font-size:13px !important;}
.bd-rules{font-size:12.5px;background:#fff;border:1px solid #E2E8F0;border-radius:8px;padding:7px 9px;} .bd-rules ul{margin:4px 0 0;padding-left:16px;}
.bd-call-h{display:flex;gap:10px;align-items:center;background:#0F172A;color:#fff;border-radius:10px;padding:8px 12px;margin-bottom:8px;}
.bd-call-h small{display:block;color:#CBD5E1;font-weight:600;} .bd-ring{font-size:22px;animation:bdring 1s ease-in-out infinite;}
@keyframes bdring{0%,100%{transform:rotate(0)}25%{transform:rotate(-14deg)}75%{transform:rotate(14deg)}}
.bd-transcript p{margin:0 0 5px;font-size:14px;font-weight:600;}
.bd-alert{border:2px solid #F59E0B;border-radius:10px;padding:8px 12px;background:#FFFBEB;} .bd-alert-h{font-weight:900;font-size:15px;margin-bottom:6px;}
.px-reply textarea{width:100%;font:inherit;font-size:14px;border:1.5px solid #CBD5E1;border-radius:10px;padding:7px 10px;resize:none;}
.px-sent{background:#EFF6FF;border-radius:10px;padding:8px 12px;margin-top:8px;} .px-sent p{margin:4px 0 0;font-size:14px;}
.px-back{background:#F1F5F9;border-left:4px solid #0F172A;border-radius:10px;padding:8px 12px;margin-top:8px;} .px-back p{margin:4px 0 0;font-size:14px;color:#0F172A;}
.px-ai{background:#FFFBEB !important;color:#78350F !important;border:1px solid #F59E0B !important;}
.px-reading{color:#1E293B;font-weight:700;} .px-via{color:#475569;font-size:12.5px !important;margin:6px 0 0;}
.px-kp{list-style:none;margin:8px 0 0;padding:0;font-size:14px;display:flex;flex-direction:column;gap:3px;} .px-kp li.ok{color:#065F46;} .px-kp li.bad{color:#991B1B;}
.px-model{margin-top:6px;font-size:14px;} .px-model summary{cursor:pointer;font-weight:800;color:#0F172A;}
/* the brief and the end of a run, on the panel */
.bd-intro-b{flex:1 1 auto;min-height:0;overflow:hidden;display:grid;place-items:center;padding:4px;}
.bd-login{width:min(900px,100%);background:#fff;border:1px solid #CBD5E1;border-radius:12px;padding:16px 22px;box-shadow:0 16px 40px -22px rgba(15,23,42,.55);text-align:center;}
.bd-login-logo{font-size:32px;} .bd-login h3{margin:4px 0;font-size:22px;color:#0F172A;} .bd-login-sub{color:#B45309;font-weight:800;margin:0 0 8px;}
.bd-login p{font-size:14.5px;line-height:1.5;text-align:left;}
.bd-plan{list-style:none;margin:8px 0;padding:0;display:flex;flex-direction:column;gap:4px;text-align:left;font-size:14.5px;font-weight:700;}
.bd-plan li{display:flex;gap:8px;align-items:center;background:#F1F5F9;border-radius:8px;padding:5px 10px;} .bd-plan li b{background:#0F172A;color:#FBBF24;border-radius:50%;width:22px;height:22px;display:grid;place-items:center;font-size:12px;flex:0 0 auto;}
.bd-plan li span{margin-left:auto;color:#475569;font-size:12.5px;white-space:nowrap;}
.bd-meta{color:#475569;font-size:13px !important;text-align:center !important;}
.bd-empty{color:#64748B;font-style:italic;}
@media (min-width:1001px) and (max-height:800px){
  .bd-site-sim{font-size:10.5px;padding:2px 10px;} .bd-site-h{padding:5px 10px;} .bd-site-logo{font-size:11.5px;padding:3px 6px;} .bd-site-n small{display:none;}
  .bd-site-bar{padding:4px 10px;} .bd-case-h{padding:5px 12px;} .bd-case-tabs{padding:5px 8px;} .bd-snav button{padding:4px 7px;}
  html:root body .bd-head h2{font-size:20px !important;} .bd-pill{padding:2px 10px;}
}
@media (max-width:1000px), (max-height:479px){
  .bd-site-view.bd-clip::after{display:none;}
  .stage-module:has(.bd-desk) .stage-body{overflow-y:auto !important;}
  .bd-body{grid-template-columns:minmax(0,1fr);} .bd-site-b{grid-template-columns:minmax(0,1fr);} .bd-site-view{flex:0 0 auto !important;}   /* a phone scrolls: what is open takes its own height, above 🎯 Your move (never over it) */
  .bd-snav{flex-direction:row;flex-wrap:wrap;border-right:none;border-bottom:1px solid #E2E8F0;}
  .bd-case-b{max-height:420px;} .bd-site-view,.bd-move,.bd-intro-b{overflow:visible;max-height:none;} .bd-site-user{display:none;}
}`;
document.head.appendChild(css);

window.CSDesk = {
  wants: (m, sim) => !!(sim && sim.desk),
  intro, step, done,
  show(id, i){ const v = view[id] || (view[id] = {}); v.ex = i; v.jump = true; window.CSPractice && redrawBox(id); },
  cs(id, top){ const v = view[id] || (view[id] = {}); v.cs = top; },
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
