/* ============================================================
   🗂 The Filing Desk: Day 5's hands-on filings, on the Halvorsen file (Coastline v. Halvorsen, LASC No. 26STCV40192, Dept. 47).

   The Practice Lab's activities ask what to do; here the trainee does it, on mock firm and court systems, field by field,
   from the 📁 Case file, preparing everything for Atty. Ashford to review:
     F1  Open the matters                 the firm's conflict system and matter system
     F2  Engagement letter data sheet     the firm's document automation tool and DMS
     F3  Reserve the motion hearing       the court's reservation system, and the firm calendar (CCP 1005(b), 1010.6)
     F4  Calendar the continued CMC       the firm calendar (Cal. Rules of Court, rule 3.725)

   Each is a scenario of bl5-sim (js/bl-practice.js) marked "filing": js/bl-lab.js lists them under the day's
   activities as the 🗂 Filing Desk, graded and saved like an activity but not part of the lab's score. Their "form"
   steps are drawn by js/cs-practice.js (each field a point) on the Legal Desk (js/bl-desk.js).

   The systems are training mock-ups (no real court's or vendor's site, name or branding); nothing typed is sent anywhere.
   Rules checked December 2026: Cal. Code Civ. Proc. 1005(b) (16 court days for moving papers, 9 for the opposition,
   5 for the reply), 1010.6(a)(3)(B) (+2 court days after electronic service), Cal. Rules of Court, rule 3.725(a)
   (CMC statement 15 calendar days before the CMC). Court days exclude weekends and the 2027 court holidays in range:
   January 18 (Martin Luther King Jr. Day), February 12 (Lincoln Day) and February 15 (Presidents' Day).
   All clients, firms and cases are fictional.
   ============================================================ */
(function(){
const lab = (window.CS_PRACTICE || {})["bl5-sim"];
if(!lab || lab.scenarios.some((s) => s.filing)) return;

const MON = ["", "jan(uary)?", "feb(ruary)?", "mar(ch)?", "apr(il)?", "may", "june?", "july?", "aug(ust)?", "sep(t|tember)?", "oct(ober)?", "nov(ember)?", "dec(ember)?"];
const pad = (n) => String(n).padStart(2, "0");
/* A date field: accepts 1/21/2027, 01/21/27, 2027-01-21 or January 21, 2027 (dashes reach the regex as " - "). */
const DATE = (m, d, y) => ({ re: `^(0?${m}/0?${d}/(20)?${y % 100}|${y}\\s*-\\s*0?${m}\\s*-\\s*0?${d}|${MON[m]}\\.?\\s+${d},?\\s+${y})$`, answer: `${pad(m)}/${pad(d)}/${y}`, hint: "MM/DD/YYYY" });
const CLIENT = { re: "^halvorsen\\s+craft\\s+brewing\\s+co(\\.|mpany)?,?\\s+(llc|l\\.\\s?l\\.\\s?c\\.?)$", answer: "Halvorsen Craft Brewing Co., LLC" };
const CASE_NO = { re: "^(lasc\\s*)?(case\\s*)?(no\\.?\\s*)?26\\s*(-\\s*)?stcv\\s*(-\\s*)?40192$", answer: "26STCV40192", hint: "Case number" };
const FIRM = "Ashford Business Law Group";
const MATTERS = "Firm matter system · training mock-up";
const CAL = "Firm calendar · Halvorsen Craft Brewing Co., LLC";

lab.scenarios.push(
/* ---------------- F1: conflict check and matter opening ---------------- */
{
  filing: true,
  title: "Open the Halvorsen Matters",
  minutes: 12,
  brief: ["Enter the conflict search for the Coastline suit, then open the litigation matter in the firm's matter system."],
  task: "It is Tuesday, December 1, 2026, 3:00 p.m. Ingrid Halvorsen called this morning and Atty. Ashford will take both matters if conflicts clear. Enter the conflict search in the firm's matter system from the 📁 Case file, handle what it finds, and then open the litigation matter. Atty. Ashford decides whether a conflict clears: you don't.",
  exhibits: [
    { label: "Intake notes (12/01/2026)", content: "ASHFORD BUSINESS LAW GROUP - NEW CLIENT INTAKE\nClient: Halvorsen Craft Brewing Co., LLC (CA LLC)\nContact: Ingrid Halvorsen, managing member (75%)\nOther member: Erik Halvorsen (25%)\nAddress: 1840 E. 7th Street, Los Angeles, CA 90021\n\nMatter A - Lawsuit\nCase: Coastline Can & Closure, Inc. v. Halvorsen Craft Brewing Co., LLC, LASC No. 26STCV40192, Dept. 47 (Stanley Mosk Courthouse)\nServed: 11/23/2026, personal delivery to Ingrid as agent for service\nOpposing party's parent: Meridian Packaging Group, Inc.\nOpposing counsel: Mitchell Brandt, Brandt & Lowe LLP\n\nMatter B - Advisory\nEmployee handbook and harassment prevention policy review before the Pasadena taproom opens (Feb. 2027).\n\nOther names mentioned: the brewery's taproom customers; the City of Pasadena (taproom permits)." },
    { label: "Ashford email 12/01", content: "From: Victoria Ashford\nTo: Legal Assistant\nDate: 12/01/2026\nRe: Halvorsen Brewing - new matters\n\nPlease run conflicts today on everyone connected to the Coastline suit before we do anything else. If conflicts clear, open two matters: the Coastline defense (I am responsible attorney) and the handbook review, each with its own engagement letter. Nothing is opened until I have cleared the conflict report." },
    { label: "Ashford email 12/02 (conflicts cleared)", content: "From: Victoria Ashford\nTo: Legal Assistant\nDate: 12/02/2026\nRe: Halvorsen conflicts - cleared\n\nI reviewed the Meridian hit with our general counsel. The 2024 lease review is unrelated and the matter is closed; conflicts are cleared. Please open the Coastline defense matter now, and the handbook review as its own advisory matter." }
  ],
  steps: [
    { t: "form", portal: MATTERS, host: "matters.firm.example/conflicts/new", form: "New conflict search · Prospective matter: Coastline v. Halvorsen",
      q: "Tuesday, 3:00 p.m.: enter every name connected to the Coastline suit, from the intake notes.",
      submit: "Run conflict search →",
      fields: [
        Object.assign({ sec: "Client side", label: "Prospective client (legal name)" }, CLIENT, { hint: "Exact legal name", why: "The client is the LLC, by its exact legal name from the intake notes." }),
        { label: "Client's owners and principals", kind: "checks", options: ["Ingrid Halvorsen", "Erik Halvorsen", "The taproom's customers", "City of Pasadena"], answer: ["Ingrid Halvorsen", "Erik Halvorsen"], why: "The client and its members are searched: Ingrid (75%) and Erik (25%). Customers and the City of Pasadena are not connected to the suit." },
        { sec: "Adverse side", label: "Adverse party", re: "^coastline\\s+can\\s*(&|and)\\s*closure,?\\s+inc\\.?$", answer: "Coastline Can & Closure, Inc.", hint: "Exact legal name", why: "The plaintiff, by its exact name from the case caption." },
        { label: "Adverse party's parent or affiliate", re: "^meridian\\s+packaging\\s+group,?\\s+inc\\.?$", answer: "Meridian Packaging Group, Inc.", why: "Affiliates of the opposing party are searched too: Coastline's parent is Meridian Packaging Group, Inc." },
        { label: "Opposing counsel (attorney)", re: "^mitchell\\s+brandt(,?\\s*esq\\.?)?$", answer: "Mitchell Brandt" },
        { label: "Opposing counsel's firm", re: "^brandt\\s*(&|and)\\s*lowe,?\\s+(llp|l\\.l\\.p\\.)$", answer: "Brandt & Lowe LLP" }
      ] },
    { t: "choice", q: "The search returns one hit: a closed 2024 matter, 'Meridian Packaging Group - Warehouse Lease Review', handled by another Ashford attorney. The system offers a 'Mark as cleared' button. What do you do?",
      options: [
        { a: "Leave it uncleared, send the conflict report with the hit to Atty. Ashford, and open nothing until she decides", ok: true, fb: "Right: you screen and flag; whether a former-client matter is a conflict is the attorney's legal judgment, and she said nothing is opened until she clears the report." },
        { a: "Mark it cleared: the matter is closed and was about a lease", ok: false, fb: "That is the legal judgment Atty. Ashford reserved for herself. Flag it; don't clear it." },
        { a: "Open the matter now and flag the hit afterwards, so no time is lost", ok: false, fb: "Atty. Ashford said nothing is opened until she clears the conflict report." },
        { a: "Call Ingrid to ask whether she minds the firm having worked for Meridian", ok: false, fb: "That discloses another client's matter and turns a conflict question over to the client. It goes to Atty. Ashford." }
      ] },
    { t: "form", portal: MATTERS, host: "matters.firm.example/matters/new", form: "Open new matter · Conflict report cleared by V. Ashford, 12/02/2026",
      q: "Wednesday, December 2: Atty. Ashford has cleared conflicts. Open the Coastline defense matter.",
      submit: "Open the matter",
      after: "Matter opened. The engagement letter comes next.",
      fields: [
        Object.assign({ label: "Client" }, CLIENT, { why: "The client is the LLC, not Ingrid personally." }),
        { label: "Matter type", kind: "select", options: ["Litigation (defense)", "Litigation (plaintiff)", "Advisory (employment)", "Corporate (transactional)"], answer: "Litigation (defense)", why: "Halvorsen is the defendant in Coastline's suit." },
        Object.assign({ label: "Court case number" }, CASE_NO, { why: "From the intake notes: LASC No. 26STCV40192." }),
        { label: "Court and department", kind: "select", options: ["LASC, Stanley Mosk Courthouse, Dept. 47", "LASC, Stanley Mosk Courthouse, Dept. 58"], answer: "LASC, Stanley Mosk Courthouse, Dept. 47", why: "The case is in Dept. 47 (Judge Castellanos). Dept. 58 is the firm's other case." },
        { label: "Responsible attorney", kind: "select", options: ["Victoria Ashford", "Legal Assistant", "Jordan (file clerk)"], answer: "Victoria Ashford", why: "Atty. Ashford's email: she is the responsible attorney. An assistant is never the responsible attorney." },
        { label: "The handbook review", kind: "radio", options: ["Open it as its own advisory matter", "Add it to this matter"], answer: "Open it as its own advisory matter", why: "Atty. Ashford asked for two matters, each with its own engagement letter." }
      ] },
    { t: "choice", q: "Ingrid emails: 'Can you just put the handbook work on the lawsuit matter? One matter and one bill is easier for us.' What do you do?",
      options: [
        { a: "Thank her, tell her you'll pass her request to Atty. Ashford, and send it to Atty. Ashford; the two matters stay as she instructed until she decides", ok: true, fb: "How the engagements are structured and billed is the attorney's decision. You pass on the client's preference; you don't change the setup on the client's say-so." },
        { a: "Merge the matters: the client is paying and asked for it", ok: false, fb: "Atty. Ashford asked for two matters with two engagement letters. Changing that is her call." },
        { a: "Tell Ingrid the law requires separate matters", ok: false, fb: "That isn't something you can tell her, and it isn't a rule you know. Route it to Atty. Ashford." },
        { a: "Ignore it: the matters are already open", ok: false, fb: "The client's request has to reach the attorney. Flag it; don't sit on it." }
      ] }
  ]
},
/* ---------------- F2: engagement letter data sheet ---------------- */
{
  filing: true,
  title: "Generate the Engagement Letter",
  minutes: 10,
  brief: ["Fill in the litigation engagement letter's data sheet in the document automation tool, then save the draft for Atty. Ashford's review."],
  task: "It is Thursday, December 3, 2026. Atty. Ashford wants the litigation engagement letter for the Coastline defense generated from the firm's automation tool and saved for her review. Work from her data sheet in the 📁 Case file. She signs the letter and decides on its terms: you don't send it to the client.",
  exhibits: [
    { label: "Data sheet from Atty. Ashford (12/02/2026)", content: "From: Victoria Ashford\nTo: Legal Assistant\nDate: 12/02/2026\nRe: Halvorsen engagement letters\n\nUse template 'CA_Litigation_Engagement_Hourly_v2026-2' (NOT the 2024 version still in the old shared drive). Data:\n- Client: Halvorsen Craft Brewing Co., LLC, attn. Ingrid Halvorsen, Managing Member\n- Matter: Defense of Coastline Can & Closure, Inc. v. Halvorsen Craft Brewing Co., LLC, LASC No. 26STCV40192\n- Rates: Victoria Ashford $475/hr; legal assistants $165/hr\n- Advance fee deposit: $15,000\n- Billing: monthly\nThe advisory handbook review gets its own letter from the advisory template.\n\nPlease leave the fee-dispute arbitration paragraph exactly as the template has it. Save the draft to the Working folder for my review." },
    { label: "Email from Ingrid Halvorsen (12/03, 8:51 a.m.)", content: "From: Ingrid Halvorsen\nTo: Legal Assistant\nDate: 12/03/2026\n\nWhen the letter is ready, can you just delete the fee arbitration part before you send it to me? I don't like arbitration. Thanks!" },
    { label: "File naming protocol (firm manual)", content: "[ClientName]_[DocumentType]_[Version]_[Date].ext\n- Date as YYYY-MM-DD\n- No spaces or special characters: use underscores or camelCase\n- No vague labels ('final', 'new', 'updated')\nExample: SmithCo_MSJDraft_Draft2_2025-07-18.docx" }
  ],
  steps: [
    { t: "form", portal: "Document automation · training mock-up", host: "docs.firm.example/templates/generate", form: "Generate document · Data sheet",
      q: "Fill in the data sheet from Atty. Ashford's email.",
      submit: "Generate draft →",
      fields: [
        { label: "Template", kind: "select", options: ["CA_Litigation_Engagement_Hourly_v2026-2", "CA_Litigation_Engagement_Hourly_v2024", "CA_Advisory_Engagement_Hourly_v2026-2"], answer: "CA_Litigation_Engagement_Hourly_v2026-2", why: "The data sheet names the v2026-2 litigation template, not the 2024 version; the advisory template is for the handbook letter." },
        Object.assign({ label: "Client legal name" }, CLIENT, { hint: "Exact legal name", why: "Spelled exactly: Halvorsen, not 'Halverson'." }),
        { label: "Scope", kind: "radio", options: ["The Coastline lawsuit only", "The Coastline lawsuit and the handbook review"], answer: "The Coastline lawsuit only", why: "The handbook review gets its own letter from the advisory template." },
        { label: "Attorney rate", kind: "select", options: ["$165/hr", "$475/hr", "$500/hr"], answer: "$475/hr" },
        { label: "Legal assistant rate", kind: "select", options: ["$165/hr", "$175/hr", "$475/hr"], answer: "$165/hr" },
        { label: "Advance fee deposit", re: "^\\$?\\s*15,?000(\\.00)?$", answer: "$15,000", hint: "Amount", why: "Fill the deposit in: a blank merge field ({{deposit_amount}}) is the classic generated-draft error." },
        { label: "Billing", kind: "radio", options: ["Monthly", "Quarterly"], answer: "Monthly" }
      ] },
    { t: "choice", q: "The draft is generated. The tool would let you delete Ingrid's least favorite paragraph, the fee-dispute arbitration clause, in seconds. What do you do?",
      options: [
        { a: "Leave the paragraph exactly as the template has it, tell Ingrid that Atty. Ashford will go over the letter's terms with her, and forward her request to Atty. Ashford", ok: true, fb: "Right: you don't edit critical legal clauses without the attorney's approval, and Atty. Ashford told you to leave this one alone. Changing engagement terms is her decision." },
        { a: "Delete it: it's the client's letter", ok: false, fb: "Atty. Ashford told you to leave it exactly as the template has it. Engagement terms are the attorney's decision." },
        { a: "Swap in the mediation clause from the clause library as a compromise", ok: false, fb: "That is still editing a legal clause without approval." },
        { a: "Delete it from Ingrid's copy only", ok: false, fb: "Two different versions of an engagement letter is worse, and it's still not your call." }
      ] },
    { t: "form", portal: "Document management (DMS) · training mock-up", host: "dms.firm.example/save", form: "Save new document · Matter: Coastline v. Halvorsen (defense)",
      q: "Save the generated draft under the naming protocol and route it.",
      submit: "Save and route",
      after: "Saved. The draft waits in the Working folder for Atty. Ashford's review and signature.",
      fields: [
        { label: "File name", re: "^halvorsen\\w*?_[a-z_]*engagement_?(letter|ltr)[a-z_]*_(draft_?0?1|v0?1)_2026\\s*-\\s*12\\s*-\\s*0?3\\.docx$", answer: "HalvorsenBrewing_LitEngagementLetter_Draft1_2026-12-03.docx", hint: "Client_DocType_Version_YYYY-MM-DD.docx", why: "Client, document type, version and the YYYY-MM-DD date, with underscores and no spaces: HalvorsenBrewing_LitEngagementLetter_Draft1_2026-12-03.docx." },
        { label: "Folder", kind: "select", options: ["Working", "Finalized", "Signed"], answer: "Working", why: "An unreviewed draft goes in Working; Finalized and Signed come after Atty. Ashford's review and the client's signature." },
        { label: "Route to", kind: "select", options: ["Atty. Ashford, for review", "Ingrid Halvorsen, for signature", "Mitchell Brandt, for information"], answer: "Atty. Ashford, for review", why: "The attorney reviews and signs before anything goes to the client." }
      ] }
  ]
},
/* ---------------- F3: reserve the motion to strike hearing ---------------- */
{
  filing: true,
  title: "Reserve the Motion to Strike Hearing",
  minutes: 14,
  brief: ["Reserve a Dept. 47 hearing date for the motion to strike on the court's reservation system, and calendar the notice, opposition and reply dates under Cal. Code Civ. Proc. 1005(b)."],
  task: "It is Monday, December 21, 2026. Atty. Ashford will file and e-serve the motion to strike Coastline's attorney fee allegations with the answer on Wednesday, December 23. Reserve the hearing on the court's reservation system as she asks, then calendar the dates that go with it. Count court days: skip weekends and court holidays (Friday, December 25; Friday, January 1; Monday, January 18, Martin Luther King Jr. Day; Friday, February 12, Lincoln Day; Monday, February 15, Presidents' Day). She confirms every date you calculate.",
  exhibits: [
    { label: "Note from Atty. Ashford (12/21, 8:45 a.m.)", content: "From: Victoria Ashford\nTo: Legal Assistant\nDate: 12/21/2026\nRe: Coastline v. Halvorsen - motion to strike\n\nPlease reserve a hearing for our motion to strike in Dept. 47 on the reservation system (the standing order says not to call the courtroom). We are the moving party. The motion will be filed and served electronically on Wednesday 12/23, with the answer.\n\nTake the earliest open slot that gives Coastline full notice under CCP 1005(b), counting the two extra court days for electronic service. Don't take the CMC morning.\n\nThen calendar: the hearing, the last day our papers could be served for that date (as a check), Coastline's opposition date and our reply date. I'll confirm them." },
    { label: "Reservation system: open slots, Dept. 47", content: "COURT RESERVATION SYSTEM (training mock-up)\nDepartment 47 - Hon. Lillian Castellanos - Motion to Strike - 8:30 a.m.\nOpen slots:\n  Tue 01/19/2027\n  Thu 02/18/2027\n  Thu 03/04/2027\n  Tue 03/23/2027 (CMC calendar)" },
    { label: "The rules (Cal. Code Civ. Proc.)", content: "CCP 1005(b): moving and supporting papers served and filed at least 16 court days before the hearing; opposition papers filed and served at least 9 court days before the hearing; reply papers at least 5 court days before the hearing.\nCCP 1010.6(a)(3)(B): after electronic service, a notice period is extended by two court days.\nCount backward from the hearing date, not counting the hearing day itself." },
    { label: "Email from Mitchell Brandt (12/21, 4:12 p.m.)", content: "From: Mitchell Brandt\nTo: Legal Assistant\nDate: 12/21/2026\nRe: Coastline v. Halvorsen\n\nI see a reservation for your motion to strike. Can you just move it to 3/23 so it's heard with the CMC? Saves everyone a trip. Just change it in the system and let me know." }
  ],
  steps: [
    { t: "form", portal: "Court reservation system · training mock-up", host: "reservations.court.example/civil/reserve", form: "Reserve a hearing · Civil motion",
      q: "Reserve the hearing as Atty. Ashford asks. Check the slots against the notice period first.",
      submit: "Reserve →",
      fields: [
        Object.assign({ label: "Case number" }, CASE_NO),
        { label: "Department", kind: "select", options: ["Dept. 47 (Castellanos)", "Dept. 58"], answer: "Dept. 47 (Castellanos)" },
        { label: "Motion type", kind: "select", options: ["Demurrer", "Motion to Strike", "Motion for Summary Judgment", "Ex Parte Application"], answer: "Motion to Strike", why: "The motion strikes Coastline's attorney fee allegations. Ex parte applications follow separate rules." },
        { label: "Moving party", kind: "select", options: ["Defendant Halvorsen Craft Brewing Co., LLC", "Plaintiff Coastline Can & Closure, Inc."], answer: "Defendant Halvorsen Craft Brewing Co., LLC" },
        { label: "Hearing date", kind: "radio", options: ["Tue 01/19/2027", "Thu 02/18/2027", "Thu 03/04/2027", "Tue 03/23/2027"], answer: "Thu 02/18/2027", why: "E-served papers need 16 + 2 = 18 court days. For January 19, the 18th court day back falls before December 23 (even skipping only the weekends and the Christmas, New Year's and Martin Luther King Jr. Day holidays), so our service is too late. February 18 is the earliest slot that works (its last day is January 21). March 23 is the CMC morning." }
      ] },
    { t: "form", portal: CAL, host: "legaldesk.lsh-training.example/calendar/new", form: "New hearing and deadlines · Coastline v. Halvorsen",
      q: "Calendar the February 18 hearing and its dates. Count court days backward from the hearing (the hearing day doesn't count).",
      submit: "Save to the calendar",
      after: "Saved as 'pending attorney confirmation' and sent to Atty. Ashford.",
      fields: [
        { label: "Entry title", re: "^halvorsen\\s*-\\s*(hearing\\s*(on|re:?)?\\s*)?(the\\s+)?(motion to strike|mts)(\\s+(hearing|hrg))?\\s*-\\s*0?2/18/(20)?27(,.*)?$", answer: "Halvorsen - Motion to Strike Hearing - 02/18/27", hint: "Client - Event - MM/DD/YY", why: "The firm's convention: client, what it is, the date, e.g. 'Halvorsen - Motion to Strike Hearing - 02/18/27'." },
        Object.assign({ label: "Last day to e-serve (and file) our papers (check)" }, DATE(1, 21, 2027), { why: "16 court days plus 2 for electronic service = 18 court days before February 18. Counting back and skipping Feb. 15 (Presidents' Day), Feb. 12 (Lincoln Day) and the weekends lands on Thursday, January 21. Our December 23 service is in time." }),
        Object.assign({ label: "Coastline's opposition due" }, DATE(2, 3, 2027), { why: "9 court days before February 18: Feb. 17, 16, 11, 10, 9, 8, 5, 4, 3 (Feb. 15 and 12 are court holidays). Wednesday, February 3." }),
        Object.assign({ label: "Our reply due" }, DATE(2, 9, 2027), { why: "5 court days before February 18: Feb. 17, 16, 11, 10, 9 (skipping Feb. 15 and 12). Tuesday, February 9." })
      ] },
    { t: "choice", q: "The motion with its exhibits runs 31 pages. What goes on the checklist for the December 23 filing, under Dept. 47's standing order?",
      options: [
        { a: "Tab and bookmark the exhibits in the e-filed PDF, lodge the proposed order separately, and deliver a tabbed, top-bound courtesy copy to the Dept. 47 drop box by noon the court day after e-filing", ok: true, fb: "Over 25 pages with exhibits, so Dept. 47 wants a courtesy copy, on its own terms. Follow this judge's order, not another department's habits." },
        { a: "No courtesy copy: the firm's Dept. 58 case never needs one", ok: false, fb: "Each department sets its own rules. Dept. 47 requires courtesy copies over 25 pages." },
        { a: "Email the PDF to the courtroom clerk instead of a courtesy copy", ok: false, fb: "The clerk's email is for procedural questions only. The order asks for a paper copy in the drop box." },
        { a: "Bring the courtesy copy to the hearing on February 18", ok: false, fb: "The order says by noon the court day after e-filing, not at the hearing." }
      ] },
    { t: "choice", q: "Mitchell Brandt emails asking you to move the hearing to March 23 to match the CMC: 'just change it in the system.' What do you do?",
      options: [
        { a: "Reply that you'll pass his request to Atty. Ashford, change nothing, and forward his email to her", ok: true, fb: "Agreeing to move a hearing is a decision for the attorney, and it is something only she can agree to with opposing counsel. The February 18 reservation and its dates stay put until she decides." },
        { a: "Move it: opposing counsel agrees, so it's a stipulation", ok: false, fb: "You can't agree to anything for the firm with opposing counsel. That is Atty. Ashford's call." },
        { a: "Tell him the court won't allow it", ok: false, fb: "You don't know that, and you don't speak for the firm. Route it to Atty. Ashford." },
        { a: "Ignore it until after the holidays", ok: false, fb: "Opposing counsel's requests go to the attorney right away." }
      ] }
  ]
},
/* ---------------- F4: the continued CMC ---------------- */
{
  filing: true,
  title: "Calendar the Continued CMC",
  minutes: 10,
  brief: ["Move the Case Management Conference to its new date on the firm calendar, with the CMC statement that moves with it."],
  task: "It is Monday, December 21, 2026. The court has continued the Case Management Conference on its own motion. Update the firm calendar and the dependent task from the 📁 Case file, and tell the people who need to know.",
  exhibits: [
    { label: "Notice of continuance (Dept. 47)", content: "NOTICE OF CONTINUANCE - LASC No. 26STCV40192, Dept. 47\nOn the court's own motion, the Case Management Conference set for 03/09/2027 is CONTINUED to 03/23/2027 at 8:30 a.m. in Dept. 47. Remote appearance via LACourtConnect permitted." },
    { label: "Note from Atty. Ashford (12/21/2026)", content: "The CMC statement deadline moves with the CMC - I've confirmed it is now 03/08/2027." },
    { label: "Firm calendar: current entries", content: "Halvorsen - Answer & Cross-Complaint Due - 12/23/26\nHalvorsen - CMC Statement Due - 02/22/27   (old date)\nHalvorsen - CMC - 03/09/27, 8:30 a.m., Dept. 47   (old date)" },
    { label: "Text from Ingrid Halvorsen (12/21, 11:30 a.m.)", content: "Ingrid Halvorsen · Mon 12/21 11:30 AM\nSaw the court moved the March thing by two weeks. Does that mean our answer gets pushed too? Can you move it so you guys aren't rushing before Christmas?" }
  ],
  steps: [
    { t: "form", portal: CAL, host: "legaldesk.lsh-training.example/calendar/edit", form: "Edit entry · Halvorsen - CMC - 03/09/27",
      q: "Update the CMC entry from the notice of continuance.",
      submit: "Save changes",
      fields: [
        { label: "Entry title", re: "^halvorsen\\s*-\\s*(continued\\s+)?(cmc|case management conference)\\s*-\\s*0?3/23/(20)?27(,.*)?$", answer: "Halvorsen - CMC - 03/23/27", hint: "Client - Event - MM/DD/YY", why: "Same convention, with the new date: 'Halvorsen - CMC - 03/23/27'." },
        Object.assign({ label: "Date" }, DATE(3, 23, 2027)),
        { label: "Time", kind: "select", options: ["8:30 a.m.", "9:00 a.m.", "1:30 p.m."], answer: "8:30 a.m." },
        { label: "Where", kind: "radio", options: ["Dept. 47; remote appearance via LACourtConnect permitted", "Dept. 47, in person only", "Dept. 58"], answer: "Dept. 47; remote appearance via LACourtConnect permitted", why: "The notice permits a remote appearance." },
        { label: "The 03/09 entry", kind: "radio", options: ["Moved to the new date (this entry)", "Kept as a backup"], answer: "Moved to the new date (this entry)", why: "One CMC, one entry. A stale 03/09 entry left on the calendar is how someone shows up on the wrong day." }
      ] },
    { t: "form", portal: CAL, host: "legaldesk.lsh-training.example/calendar/edit", form: "Edit entry · Halvorsen - CMC Statement Due - 02/22/27",
      q: "Move the dependent deadline and tell the people who need to know.",
      submit: "Save and notify",
      fields: [
        Object.assign({ label: "CMC statement due" }, DATE(3, 8, 2027), { why: "Atty. Ashford confirmed March 8, 2027: 15 calendar days before the March 23 CMC." }),
        { label: "The rule behind it", kind: "select", options: ["15 calendar days before the CMC (Cal. Rules of Court, rule 3.725)", "16 court days before the CMC (CCP 1005)", "30 days after the notice"], answer: "15 calendar days before the CMC (Cal. Rules of Court, rule 3.725)", why: "Rule 3.725(a): each party files and serves its case management statement no later than 15 calendar days before the CMC. 03/23 minus 15 days is Monday, 03/08. CCP 1005 is for motions." },
        { label: "Notify", kind: "checks", options: ["Atty. Ashford", "The Halvorsen team (task board)", "Mitchell Brandt", "The Dept. 47 clerk"], answer: ["Atty. Ashford", "The Halvorsen team (task board)"], why: "When a deadline shifts, tell the attorney and the team and update the task board. The court sent the notice; opposing counsel got it from the court." }
      ] },
    { t: "choice", q: "Ingrid asks whether the answer moves too, and whether you can push it past Christmas. What do you do?",
      options: [
        { a: "Tell her you can't advise on deadlines, keep 12/23 on the calendar, and send her question to Atty. Ashford right away", ok: true, fb: "The continuance moved the CMC and its statement, nothing else. Whether any deadline can or should move is the attorney's decision; until she says otherwise, 12/23 stays." },
        { a: "Move the answer to 01/06/2027, two weeks later, like the CMC", ok: false, fb: "The notice continued the CMC only. Moving a filing deadline on the calendar without the attorney is how defaults happen." },
        { a: "Tell her the answer can't be moved under any circumstances", ok: false, fb: "That's legal advice, and not necessarily right (extensions exist). Route it to Atty. Ashford." },
        { a: "Ask Mitchell Brandt for an extension on the firm's behalf", ok: false, fb: "Only Atty. Ashford can ask opposing counsel for an extension." }
      ] }
  ]
}
);
})();
