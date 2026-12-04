/* ============================================================
   🖥 One screen, no scrolling: the trainee's own 🏅 Scorecard.

   The Scorecard is the standard LSH card (js/lsh-scorecard.js, the EA / PA format) and stays exactly as it is drawn; this
   only changes how much of it shows at once, on a window of 1001×480 or more (under that, the page scrolls as it always did):
     • Day tabs on the trainee's card (Overall, Day 1 … Day 5, each with its score): the card shows the Overall row and the
       chosen day's row with its "what makes up this score", not all five days at once. The day in progress opens first.
     • The page's sections then scale down together (CSS zoom, never below 55%) until the whole page fits the window.
   Printing shows every day at full size, as before.
   ============================================================ */
(function(){
const ROOM = () => innerWidth >= 1001 && innerHeight >= 480;
let pick = null;   // the day the trainee chose; null: the day in progress

function days(card){
  return [...card.querySelectorAll("tr.lsc-day")].map((tr) => {
    const why = tr.nextElementSibling && tr.nextElementSibling.classList.contains("lsc-day-why") ? tr.nextElementSibling : null;
    const name = (tr.querySelector(".lsc-pt-m") || tr).textContent.trim();
    const n = (name.match(/Day\s*(\d+)/i) || [])[1] || "";
    const val = ((tr.querySelector(".lsc-pt-v") || {}).textContent || "").trim();
    const started = !/not started/i.test(name) || /\d/.test(val);
    return { tr, why, n, val, started };
  });
}

function tabs(page){
  const card = page.querySelector(".lsc-card");
  if(!card) return;
  const ds = days(card);
  if(!ds.length) return;
  const room = ROOM();
  if(!room){ ds.forEach((d) => { d.tr.classList.remove("bl-sc-hide"); if(d.why) d.why.classList.remove("bl-sc-hide"); }); card.querySelectorAll(".bl-sc-tabs").forEach((t) => t.remove()); return; }
  const live = ds.filter((d) => d.started).pop();
  const sel = ds.find((d) => d.n === pick) || live || ds[0];
  ds.forEach((d) => { const on = d === sel; d.tr.classList.toggle("bl-sc-hide", !on); if(d.why) d.why.classList.toggle("bl-sc-hide", !on); });
  let bar = card.querySelector(".bl-sc-tabs");
  const html = ds.map((d) => `<button type="button" class="bl-sc-tab${d === sel ? " on" : ""}" onclick="BLOneScreen.day('${d.n}')">Day ${d.n}<b>${d.val && d.val !== "—" ? d.val : "—"}</b></button>`).join("");
  const sig = ds.map((d) => d.n + d.val).join("|") + "#" + sel.n;
  if(bar && bar.dataset.sig === sig) return;
  if(!bar){
    bar = document.createElement("div");
    bar.className = "bl-sc-tabs";
    bar.setAttribute("role", "tablist");
    const head = card.querySelector(".lsc-pt-h");
    if(head) head.after(bar); else card.prepend(bar);
  }
  bar.dataset.sig = sig;
  bar.innerHTML = `<span class="bl-sc-tabs-k">📅 Show</span>${html}`;
}

// The page sits in the window like the deck player (#app one window high, the page the room between the top bar and the
// footer); its sections scale together until nothing in it overflows.
function fitPage(page){
  const kids = [...page.children];
  kids.forEach((k) => (k.style.zoom = ""));
  document.body.classList.toggle("bl-one", ROOM());
  if(!ROOM()) return;
  const over = () => page.scrollHeight > page.clientHeight + 1;
  let z = 1;
  while(over() && z > 0.55){ z = Math.round((z - 0.03) * 100) / 100; kids.forEach((k) => (k.style.zoom = z)); }
  page.scrollTop = 0;
}

function run(){
  const page = document.querySelector(".lsc-page.lsc-mine");
  if(!page){ document.body.classList.remove("bl-one"); return; }
  tabs(page);
  fitPage(page);
}
let queued = false;
const soon = () => { if(queued) return; queued = true; requestAnimationFrame(() => { queued = false; run(); }); };
new MutationObserver(soon).observe(document.documentElement, { childList: true, subtree: true });
addEventListener("resize", soon);
document.addEventListener("toggle", soon, true);   // "what makes up this score" opened or closed

window.BLOneScreen = { day(n){ pick = String(n); soon(); }, run };

const css = document.createElement("style");
css.textContent = `
.lsc-mine .bl-sc-hide{display:none;}
html body.bl-one #app:has(.lsc-mine){height:100vh !important;min-height:0 !important;}
html body.bl-one main:has(> .lsc-mine){display:flex !important;flex-direction:column !important;flex:1 1 0 !important;min-height:0 !important;padding-bottom:12px !important;}
html body.bl-one main > .lsc-page.lsc-mine > *{flex-shrink:0 !important;}
html:root body.bl-one:not(#a):not(#b) main:has(> .lsc-mine) ~ .footer-note{margin-top:0 !important;padding:5px 24px 7px !important;font-size:11.5px !important;}
html body.bl-one main > .lsc-page.lsc-mine{flex:1 1 0 !important;min-height:0 !important;overflow:hidden !important;gap:12px !important;}
.bl-sc-tabs{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:12px 16px 4px;}
.bl-sc-tabs-k{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#64748B;margin-right:4px;}
.bl-sc-tab{display:inline-flex;align-items:center;gap:8px;border:1.5px solid #CBD5E1;background:#fff;color:#1A2238;border-radius:9999px;padding:7px 16px;font:700 14px/1 "Plus Jakarta Sans",Inter,system-ui,sans-serif;cursor:pointer;}
.bl-sc-tab b{font-variant-numeric:tabular-nums;color:#64748B;font-weight:800;}
.bl-sc-tab:hover{border-color:#E5A93B;}
.bl-sc-tab.on{background:linear-gradient(135deg,#E8B84B 0%,#D49A2A 100%);border-color:#D49A2A;color:#1A2238;}
.bl-sc-tab.on b{color:#1A2238;}
.bl-sc-tab:focus-visible{outline:3px solid #1A2238;outline-offset:2px;}
@media print{ html body.bl-one #app:has(.lsc-mine){height:auto !important;} html body.bl-one main > .lsc-page.lsc-mine{overflow:visible !important;} .lsc-mine .bl-sc-hide{display:table-row !important;} .bl-sc-tabs{display:none !important;} .lsc-mine > *{zoom:1 !important;} }
`;
document.head.appendChild(css);
})();
