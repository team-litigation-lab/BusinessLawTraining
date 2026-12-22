/* ============================================================
   🗂 The Filing Desk: Day 3's hands-on filings, on the Takahara Cold Brew file (The Takahara File).

   Same pattern as Day 1 (js/bl-filing.js): each filing is a scenario of bl3-sim (js/bl-practice.js) marked "filing",
   listed by js/bl-lab.js under the day's activities, graded and saved like an activity but not part of the lab's score.
     F1  Notice of Stay of Proceedings (Judicial Council form CM-180)   the state court's e-filing portal
     F2  After the 341 meeting: the trustee request tracker and the Subchapter V calendar
     F3  The Brightwater demand letter                                 the firm's letter generator
     F4  The Redwood Hollow NDA: signature block and e-signature envelope

   The trainee prepares drafts for Atty. Ashford to review, sign and send: nothing is filed or sent from here.
   The portals are training mock-ups (no real court's or agency's site, name or branding); nothing typed is sent anywhere.
   Rules as published (checked December 2026): Cal. Rules of Court, rule 3.650 and form CM-180 (Rev. January 1, 2007);
   11 U.S.C. 1188(a) and (c), 1189(b); Fed. R. Bankr. P. 9006(a); Cal. Rules of Professional Conduct, rule 3.10.
   All clients, firms, people and cases are fictional.
   ============================================================ */
(function(){
const lab = (window.CS_PRACTICE || {})["bl3-sim"];
if(!lab || lab.scenarios.some((s) => s.filing)) return;

const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
/* A date typed as 12/30/2026, December 30, 2026 or 2026-12-30 (every dash reaches the regex as " - "). */
const date = (m, d, y) => ({ re: `^(0?${m}/0?${d}/${y}|${MONTHS[m - 1]}\\s+0?${d},?\\s+${y}|${y}\\s*-\\s*0?${m}\\s*-\\s*0?${d})$`,
  answer: `${String(m).padStart(2, "0")}/${String(d).padStart(2, "0")}/${y}`, hint: "MM/DD/YYYY" });
const LLC = { re: "^takahara\\s+cold\\s+brew\\s+co\\.?,?\\s+(llc|l\\.\\s?l\\.\\s?c\\.?)$", answer: "Takahara Cold Brew Co., LLC" };
const BK_NO = { re: "^2:26\\s*-\\s*bk\\s*-\\s*19482$", answer: "2:26-bk-19482", hint: "e.g. 2:26-bk-00000" };
const COURT = "Court e-filing · training mock-up";
const DESK = "Legal Desk · Ashford Business Law Group (training mock-up)";

lab.scenarios.push(
/* ---------------- F1: Notice of Stay of Proceedings (CM-180) ---------------- */
{
  filing: true,
  title: "Notice of Stay in the Pacific Paper Case",
  minutes: 12,
  brief: ["Prepare the Notice of Stay of Proceedings (form CM-180) for the Pacific Paper & Packaging lawsuit in L.A. Superior Court, for Atty. Ashford to sign before the December 9 hearing."],
  task: "It is Thursday, December 3, 2026, 9:00 a.m. Pacific Paper & Packaging's collection lawsuit against the company has a hearing on Wednesday, December 9. Atty. Ashford asked for a notice of bankruptcy and stay so it is filed before then. Prepare the Judicial Council's Notice of Stay of Proceedings (form CM-180) on the court's e-filing portal as a draft, from the 📁 Case file. Atty. Ashford reviews, signs and files it: you do not file it.",
  exhibits: [
    { label: "Email from Atty. Ashford (8:20 a.m.)", content: "From: Victoria Ashford\nTo: Legal Assistant\nDate: 12/03/2026 8:20 a.m.\nRe: Takahara - Pacific Paper notice of stay\n\nPlease prepare the Notice of Stay of Proceedings (CM-180) for the Pacific Paper case, for my signature. I am the declarant, as counsel for the company. The company is the only defendant, so the whole case is stayed: check 'all parties'. Attach the court's Notice of Chapter 11 Bankruptcy Case as Exhibit A, and check that it shows everything the form asks for.\n\nSave it as a draft on the e-filing portal. I will sign it, file it and serve it. Nothing goes to the court or to Pacific Paper's counsel until I have signed." },
    { label: "Superior Court docket (summary)", content: "SUPERIOR COURT OF CALIFORNIA, COUNTY OF LOS ANGELES (training mock-up)\nCase No.: 26STCV31842   Unlimited civil\nPacific Paper & Packaging, Inc. v. Takahara Cold Brew Co., LLC\nPlaintiff's counsel: Dana Whitcomb, Whitcomb & Lyle LLP\nDefendant: Takahara Cold Brew Co., LLC (the only defendant). Answer filed 10/19/2026 by Ashford Business Law Group.\nNext hearing: 12/09/2026, 8:30 a.m., Dept. 34" },
    { label: "Notice of Chapter 11 Bankruptcy Case (excerpt)", content: "UNITED STATES BANKRUPTCY COURT, CENTRAL DISTRICT OF CALIFORNIA, LOS ANGELES DIVISION\nNotice of Chapter 11 Bankruptcy Case (Subchapter V)\nDebtor: Takahara Cold Brew Co., LLC\nCase number: 2:26-bk-19482   Date filed: 11/17/2026\nSubchapter V trustee: Andrea Moretti" },
    { label: "Text message from Midori Takahara", content: "Midori Takahara · Thu 12/03 8:47 AM\nPacific Paper's lawyer called me directly. Can't you just call the judge's clerk and tell them we're bankrupt? Then nobody has to file anything and we save the fees." }
  ],
  steps: [
    { t: "choice", q: "Where does the notice of stay go?",
      options: [
        { a: "In the Pacific Paper case in L.A. Superior Court (No. 26STCV31842), on form CM-180 with the bankruptcy notice attached, served on Pacific Paper's counsel", ok: true, fb: "The stay has to be put on the record of the court where the lawsuit is pending. California Rules of Court, rule 3.650 requires the party who caused the stay to serve and file a notice of stay (form CM-180) right away, served on every party who has appeared." },
        { a: "In the bankruptcy case, through the bankruptcy court's e-filing system", ok: false, fb: "The bankruptcy court already knows about the case. The Superior Court judge hearing Pacific Paper's case does not, until the notice is filed in that case." },
        { a: "Nowhere: the stay is automatic, so Pacific Paper's lawyer will tell the judge", ok: false, fb: "The stay is automatic, but the Superior Court needs notice. Rule 3.650 puts that duty on the party who caused the stay: the company." },
        { a: "By email to Pacific Paper's counsel only", ok: false, fb: "That leaves the judge without notice before the December 9 hearing. The notice is filed in the case and served on the parties." }
      ] },
    { t: "form", portal: COURT, host: "efile.court.example/civil/26STCV31842/new", form: "Notice of Stay of Proceedings (form CM-180) · Draft",
      q: "Fill in the notice from Atty. Ashford's email and the docket.",
      submit: "Save the notice →",
      fields: [
        { label: "Superior Court case number", re: "^26stcv31842$", answer: "26STCV31842", hint: "From the docket", why: "The state court case number, from the docket." },
        { sec: "1. Declarant", label: "Declarant's name", re: "^(atty\\.?\\s+)?victoria\\s+ashford$", answer: "Victoria Ashford", why: "Atty. Ashford's email: she is the declarant." },
        { label: "The declarant is", kind: "radio", options: ["The party who caused the stay", "The attorney for the party who caused the stay", "The plaintiff's attorney (that party hasn't appeared)"], answer: "The attorney for the party who caused the stay", why: "The company caused the stay by filing bankruptcy; Atty. Ashford is its attorney. It has appeared (answer filed 10/19/2026)." },
        { sec: "2. This case is stayed", label: "The stay applies", kind: "radio", options: ["With regard to all parties", "With regard to certain parties only"], answer: "With regard to all parties", why: "The company is the only defendant (Atty. Ashford's email)." },
        { sec: "3. Reason for the stay", label: "Reason", kind: "select", options: ["Automatic stay caused by a filing in another court", "Order of a federal court or of a higher California court", "Contractual arbitration", "Other"], answer: "Automatic stay caused by a filing in another court", why: "Item 3a: the stay comes from the bankruptcy filing (11 U.S.C. 362), not a court order." }
      ] },
    { t: "form", portal: COURT, host: "efile.court.example/civil/26STCV31842/new/exhibit-a", form: "Exhibit A and service · Draft",
      q: "Item 3a: the attachment must show the court, the case number, the debtor and the petitioners. Check Exhibit A against the form, then choose who is served.",
      after: "The draft waits for Atty. Ashford to sign, file and serve it.",
      fields: [
        { sec: "Exhibit A: Notice of Chapter 11 Bankruptcy Case", label: "Court", kind: "select", options: ["U.S. Bankruptcy Court, Central District of California", "U.S. District Court, Central District of California", "Superior Court of California, County of Los Angeles"], answer: "U.S. Bankruptcy Court, Central District of California" },
        Object.assign({ label: "Bankruptcy case number" }, BK_NO, { why: "From the bankruptcy notice: 2:26-bk-19482." }),
        Object.assign({ label: "Debtor" }, LLC, { why: "The debtor's exact legal name, as on the bankruptcy notice." }),
        Object.assign({ label: "Date the petition was filed" }, date(11, 17, 2026), { why: "The stay arose when the petition was filed on November 17, 2026." }),
        { label: "Chapter", kind: "select", options: ["Chapter 7", "Chapter 11 (Subchapter V)", "Chapter 13"], answer: "Chapter 11 (Subchapter V)" },
        { sec: "Service", label: "Serve the notice on", kind: "checks", options: ["Pacific Paper & Packaging, Inc., through its counsel", "Coastline Equipment Finance", "Brightwater Markets, Inc."], answer: ["Pacific Paper & Packaging, Inc., through its counsel"], why: "Rule 3.650: serve all parties who have appeared. Coastline and Brightwater aren't parties to this case." }
      ] },
    { t: "choice", q: "Midori texts: 'Can't you just call the judge's clerk and tell them we're bankrupt, so nobody has to file anything?' What do you do?",
      options: [
        { a: "Tell Midori that Atty. Ashford is handling the notice to the court, and forward her text and the fact that Pacific Paper's lawyer called her directly to Atty. Ashford", ok: true, fb: "How the court is told, and what to do about opposing counsel calling a represented client, are Atty. Ashford's calls. You keep the client informed without advising her and pass on what she told you." },
        { a: "Call the clerk: it's quicker and saves the client money", ok: false, fb: "A phone call to the clerk is not notice under rule 3.650, and contacting the court for the client is not your call to make." },
        { a: "Tell Midori a phone call isn't enough under the Rules of Court, so she must sign the notice herself today", ok: false, fb: "That's legal advice, and wrong: Atty. Ashford signs as the declarant." },
        { a: "Hold the draft until after the December 9 hearing, in case Pacific Paper dismisses the case", ok: false, fb: "The rule says 'immediately', and the hearing is in six days. Holding it is the opposite of what Atty. Ashford asked." }
      ] }
  ]
},
/* ---------------- F2: After the 341 meeting ---------------- */
{
  filing: true,
  title: "After the 341 Meeting: Requests and Deadlines",
  minutes: 12,
  brief: ["Log what was asked for at the meeting of creditors, and put the Subchapter V deadlines on the firm calendar."],
  task: "It is Wednesday, December 16, 2026, 11:30 a.m. The meeting of creditors has just ended. Log the document request and the continued meeting on the case tracker, then calendar the Subchapter V deadlines from the court's notice and the Bankruptcy Code, as Atty. Ashford asked. Work from the 📁 Case file.",
  exhibits: [
    { label: "Your notes: meeting of creditors (12/16/2026)", content: "MEETING OF CREDITORS (11 U.S.C. 341) - Takahara Cold Brew Co., LLC, No. 2:26-bk-19482\nDecember 16, 2026, 10:00 a.m., by video. Presided over by the Office of the U.S. Trustee. Subchapter V trustee Andrea Moretti attended.\nFor the debtor: Midori Takahara (managing member, sworn), Atty. Ashford.\nCreditors attending: Pacific Harbor Bank, Coastline Equipment Finance.\nRequest: six months of bank statements (June through November 2026) by December 30, 2026.\nThe meeting was continued to January 6, 2027 at 10:00 a.m., by video." },
    { label: "Email from Atty. Ashford (11:20 a.m.)", content: "From: Victoria Ashford\nTo: Legal Assistant\nDate: 12/16/2026 11:20 a.m.\nRe: Takahara - after the 341\n\nPlease log the bank statement request and the continued meeting. The statements come to me first: I review them before anything goes to the U.S. Trustee or Ms. Moretti.\n\nThen calendar the Subchapter V deadlines: the debtor's report before the status conference (11 U.S.C. 1188(c): no later than 14 days before it) and the plan (1189(b): 90 days after the order for relief, which here is the petition date). Count them under Bankruptcy Rule 9006(a). Reminders 7 days ahead." },
    { label: "Court notice (excerpt)", content: "Date filed: 11/17/2026 (voluntary petition: the order for relief)\nStatus conference: January 13, 2027 at 9:30 a.m.\nDeadline to file a proof of claim: January 26, 2027 (non-governmental units)" },
    { label: "Email from Midori Takahara (11:41 a.m.)", content: "From: Midori Takahara\nTo: Legal Assistant\nDate: 12/16/2026 11:41 a.m.\nSubject: bank statements\n\nI can download all six months tonight. I'll just email them straight to the trustee so we're done, and then I don't need to do the January 6 one, right?" }
  ],
  steps: [
    { t: "form", portal: DESK, host: "legaldesk.lsh-training.example/takahara/requests/new", form: "Case tracker · Document request and continued meeting",
      q: "Log the request and the continued meeting from your notes and Atty. Ashford's email.",
      submit: "Save to the tracker →",
      fields: [
        { sec: "Request", label: "Documents requested", kind: "select", options: ["Bank statements, June through November 2026", "Bank statements, November 2026 only", "The 2025 federal tax return"], answer: "Bank statements, June through November 2026", why: "Six months of bank statements, June through November 2026 (your notes)." },
        Object.assign({ label: "Due to the requester by" }, date(12, 30, 2026), { why: "Your notes: by December 30, 2026." }),
        { label: "Route", kind: "radio", options: ["Midori → Atty. Ashford reviews → sent to the requester", "Midori sends them straight to the requester"], answer: "Midori → Atty. Ashford reviews → sent to the requester", why: "Atty. Ashford's email: the statements come to her first." },
        { sec: "Continued meeting of creditors", label: "Date", ...date(1, 6, 2027), why: "The meeting was continued to January 6, 2027." },
        { label: "Time", re: "^10(:00)?\\s*a\\.?\\s*m\\.?$", answer: "10:00 a.m.", hint: "e.g. 9:00 a.m.", why: "Continued to 10:00 a.m., by video." }
      ] },
    { t: "choice", q: "Midori will email the statements straight to the trustee and thinks she can skip the January 6 meeting. What do you do?",
      options: [
        { a: "Ask her to send the statements to you for Atty. Ashford's review first, tell her Atty. Ashford will confirm what January 6 involves, and forward her email to Atty. Ashford", ok: true, fb: "Documents go to the trustee through the attorney, and whether and how Midori must attend the continued meeting is Atty. Ashford's to answer. You keep January 6 on the calendar." },
        { a: "Tell her that's fine: once the documents are in, the continued meeting is usually cancelled", ok: false, fb: "That's legal advice, and the continued meeting stays on the calendar unless the U.S. Trustee says otherwise. The documents also go to Atty. Ashford first." },
        { a: "Let her send them: it is her company's information", ok: false, fb: "Atty. Ashford asked to review the statements before anything goes to the U.S. Trustee or Ms. Moretti." },
        { a: "Take January 6 off the calendar, since the statements will be in by December 30", ok: false, fb: "Nobody has cancelled the continued meeting. It stays calendared." }
      ] },
    { t: "form", portal: DESK, host: "legaldesk.lsh-training.example/takahara/calendar/new", form: "Firm calendar · Subchapter V deadlines",
      q: "Calendar the deadlines Atty. Ashford asked for. Count them under Bankruptcy Rule 9006(a): leave out the day of the event, count every day, and if the last day is a weekend or a legal holiday, it moves to the next day that isn't.",
      submit: "Save to the calendar",
      fields: [
        Object.assign({ sec: "Status conference (from the court's notice)", label: "Status conference" }, date(1, 13, 2027), { why: "From the court's notice." }),
        Object.assign({ sec: "Debtor's report (11 U.S.C. 1188(c))", label: "File and serve the report by" }, date(12, 30, 2026), { why: "14 days before January 13, counting back: January 12 is day 1, December 30 (a Wednesday) is day 14." }),
        Object.assign({ sec: "Plan (11 U.S.C. 1189(b))", label: "File the plan by" }, date(2, 16, 2027), { why: "Day 90 (13 + 31 + 31 + 15) is Monday, February 15, 2027: Washington's Birthday, a legal holiday, so it moves to Tuesday, February 16 (Rule 9006(a)(1)(C))." }),
        { label: "Reminder", kind: "select", options: ["On the due date", "7 days before the due date"], answer: "7 days before the due date", why: "Atty. Ashford asked for reminders 7 days ahead." }
      ] },
    { t: "choice", q: "Midori calls: 'The Arroyo Seco deal won't be signed by February. Can we just file the plan late? Nobody will mind.' What do you do?",
      options: [
        { a: "Tell her the deadline is on the calendar and that you're passing her question to Atty. Ashford today, then send it to her with the Arroyo Seco timing", ok: true, fb: "Only the court can extend the plan deadline, and whether to ask is Atty. Ashford's decision. You keep the deadline calendared and route the question." },
        { a: "Tell her late plans are common in Subchapter V and not to worry", ok: false, fb: "That's legal advice, and wrong: the Code sets the deadline, and only the court can extend it." },
        { a: "Move the calendar entry to March, when the deal should be signed", ok: false, fb: "The deadline doesn't move because the client wants it to. Changing it on the calendar hides it from the attorney." },
        { a: "Prepare a motion to extend and file it yourself", ok: false, fb: "Whether to ask for an extension, and on what grounds, is Atty. Ashford's call, and you don't file." }
      ] }
  ]
},
/* ---------------- F3: The Brightwater demand letter ---------------- */
{
  filing: true,
  title: "Draft the Brightwater Demand Letter",
  minutes: 12,
  brief: ["Fill in the firm's unpaid-invoice demand letter for Brightwater Markets, Inc., for Atty. Ashford's signature."],
  task: "It is Thursday, December 3, 2026. Atty. Ashford wants a demand letter to Brightwater Markets, Inc., dated today, for her signature, on the firm's unpaid-invoice template. Fill it in on the letter generator from the 📁 Case file and save it as a draft for her review.",
  exhibits: [
    { label: "Email from Atty. Ashford", content: "From: Victoria Ashford\nTo: Legal Assistant\nDate: 12/03/2026\nRe: Brightwater\n\nPlease draft a demand letter for my signature using our unpaid-invoice template, dated today. Ten business days to pay. Keep it professional.\n\nDemand only the past-due invoices. For consequences, I approve: a lawsuit to recover the debt, interest at the contract rate, and attorney's fees under the agreement. Nothing else.\n\nOnce I've signed, it goes by email and by certified mail, return receipt requested." },
    { label: "Account summary: Brightwater Markets, Inc.", content: "Customer: Brightwater Markets, Inc., Attn: Laura Chen, Director of Purchasing, 900 Harbor Way, Long Beach, CA 90802, lchen@brightwatermarkets.example.com\nWholesale Supply Agreement dated 02/01/2026 (Sec. 5: payment Net 30; Sec. 5.3: past-due amounts bear interest at 10% per year; Sec. 14: prevailing party recovers attorney's fees)\nInvoice #4471 - delivered 08/14/2026 - $12,800 - due 09/13/2026 - unpaid\nInvoice #4488 - delivered 09/03/2026 - $14,200 - due 10/03/2026 - unpaid\nInvoice #4502 - delivered 09/22/2026 - $11,400 - due 10/22/2026 - unpaid\nInvoice #4519 - delivered 11/20/2026 - $9,600 - due 12/20/2026 - not yet due\nTotal past due: $38,400" },
    { label: "Email from Midori Takahara", content: "From: Midori Takahara\nTo: Legal Assistant\nDate: 12/03/2026\nRe: Brightwater\n\nCan the letter say we'll report them to the police for stealing our product if they don't pay? And add 25% interest - they deserve it." },
    { label: "December 2026 calendar", content: "December 2026: business days\nThu 3 · Fri 4\nMon 7 · Tue 8 · Wed 9 · Thu 10 · Fri 11\nMon 14 · Tue 15 · Wed 16 · Thu 17 · Fri 18\nNo state or federal holidays between December 4 and December 18." }
  ],
  steps: [
    { t: "form", portal: "Letter generator · training mock-up", host: "legaldesk.lsh-training.example/letters/unpaid-invoice/1", form: "Unpaid-invoice demand · Page 1 of 2 · Recipient and delivery",
      q: "Page 1: who the letter goes to, and how. Fill it in from the account summary and Atty. Ashford's email.",
      submit: "Save page 1 →",
      fields: [
        { sec: "Recipient", label: "Name", re: "^(ms\\.?\\s+)?laura\\s+chen$", answer: "Laura Chen" },
        { label: "Title", re: "^director\\s+of\\s+purchasing$", answer: "Director of Purchasing" },
        { label: "Company", re: "^brightwater\\s+markets,?\\s+inc\\.?$", answer: "Brightwater Markets, Inc.", why: "The customer's full legal name, with 'Inc.'." },
        { label: "Street address", re: "^900\\s+harbor\\s+(way|wy)\\.?$", answer: "900 Harbor Way" },
        { label: "City, state, ZIP", re: "^long\\s+beach,?\\s+(ca|california)\\s+90802(\\s*-\\s*\\d{4})?$", answer: "Long Beach, CA 90802" },
        { sec: "Delivery (after Atty. Ashford signs)", label: "Send by", kind: "checks", options: ["Email", "Certified mail, return receipt requested", "Text message to Laura Chen", "Hand delivery by Midori"], answer: ["Email", "Certified mail, return receipt requested"], why: "Atty. Ashford's email: by email and by certified mail, return receipt requested." }
      ] },
    { t: "form", portal: "Letter generator · training mock-up", host: "legaldesk.lsh-training.example/letters/unpaid-invoice/2", form: "Unpaid-invoice demand · Page 2 of 2 · The demand",
      q: "Page 2: what is demanded, by when, and the consequences Atty. Ashford approved.",
      after: "The draft waits for Atty. Ashford to review and sign.",
      fields: [
        { sec: "The demand", label: "Invoices demanded", kind: "checks", options: ["#4471", "#4488", "#4502", "#4519"], answer: ["#4471", "#4488", "#4502"], why: "Past-due only: #4519 is due December 20." },
        { label: "Amount demanded", re: "^\\$?\\s*38,?400(\\.00)?$", answer: "$38,400.00", why: "$12,800 + $14,200 + $11,400." },
        Object.assign({ label: "Pay no later than" }, date(12, 17, 2026), { why: "Ten business days after Thu 12/3: Fri 12/4 is 1, 12/7 to 12/11 are 2 to 6, 12/14 to 12/17 are 7 to 10." }),
        { sec: "Consequences", label: "Interest", kind: "select", options: ["10% per year (Sec. 5.3)", "1.5% per month", "25% per year"], answer: "10% per year (Sec. 5.3)", why: "The contract rate (Sec. 5.3), as Atty. Ashford approved." },
        { label: "Also state", kind: "checks", options: ["A lawsuit to recover the debt", "Attorney's fees under Sec. 14", "A report to the police"], answer: ["A lawsuit to recover the debt", "Attorney's fees under Sec. 14"], why: "Only what Atty. Ashford approved. Threatening criminal charges for an advantage in a civil dispute is barred (Cal. Rule of Prof. Conduct 3.10)." }
      ] },
    { t: "choice", q: "Midori wants the police threat and 25% interest in the letter. What do you do?",
      options: [
        { a: "Keep the draft as Atty. Ashford approved it, tell Midori her request is going to Atty. Ashford, and forward it to her", ok: true, fb: "What the letter says is the attorney's decision. You keep the draft to her instructions and route the client's request." },
        { a: "Add both: the client is paying for the letter", ok: false, fb: "Atty. Ashford approved the consequences, nothing else. A threat of criminal charges to gain an advantage in a civil dispute is barred for California lawyers (rule 3.10), and the contract rate is 10%." },
        { a: "Tell Midori a police threat is illegal and 25% is usury", ok: false, fb: "That's legal advice. Route her request to Atty. Ashford." },
        { a: "Add the 25% interest but leave out the police threat", ok: false, fb: "The contract sets 10% per year, and the rate in the letter is Atty. Ashford's call." }
      ] },
    { t: "choice", q: "Devin emails at 4:45 p.m.: 'Victoria's in court. Can you put her e-signature on it and send it tonight? Every day counts.' What do you do?",
      options: [
        { a: "Tell Devin the draft is ready for Atty. Ashford's signature, and send it to her with a note that the client wants it out today", ok: true, fb: "The letter goes out over her signature, so she signs it. Flagging the client's timing keeps it moving." },
        { a: "Apply her e-signature and send it: she asked for the letter", ok: false, fb: "She asked for a draft for her signature. Signing for her sends a letter she hasn't approved." },
        { a: "Send it unsigned, from your own email", ok: false, fb: "Nothing goes to an opposing party without Atty. Ashford's approval." },
        { a: "Tell Devin to send the draft himself", ok: false, fb: "An unreviewed draft would go out as if it were the firm's letter." }
      ] }
  ]
},
/* ---------------- F4: The Redwood Hollow NDA, signed right ---------------- */
{
  filing: true,
  title: "Set Up the NDA for Signature",
  minutes: 10,
  brief: ["Prepare the company's signature block and the e-signature envelope for the negotiated Redwood Hollow NDA."],
  task: "It is Wednesday, December 9, 2026. Atty. Ashford has negotiated the Redwood Hollow NDA: it is now mutual, with a three-year term. Prepare the company's signature block and the e-signature envelope as a draft for her to review and send. Work from the 📁 Case file.",
  exhibits: [
    { label: "Email from Atty. Ashford (9:05 a.m.)", content: "From: Victoria Ashford\nTo: Legal Assistant\nDate: 12/09/2026 9:05 a.m.\nRe: Redwood NDA - execution\n\nThe final NDA is in the folder (Redwood_Takahara_Mutual_NDA_Final_120926.docx). Please set it up for signature:\n- Takahara signs through Midori, as managing member. She is the only one authorized to sign for the company. Devin does not sign.\n- Redwood signs through Owen Castellanos, its managing member (ocastellanos@redwoodhollow.example.com).\n- Section 6 allows counterparts and electronic signatures.\n- Leave the date lines blank: the platform fills them in when each person signs.\n- Copy me on the envelope. Save it as a draft: I'll send it." },
    { label: "Final NDA: signature page (draft)", content: "MUTUAL CONFIDENTIALITY AGREEMENT\nRedwood Hollow Capital LLC and Takahara Cold Brew Co., LLC\n...\n6. Counterparts; Electronic Signatures. This Agreement may be executed in counterparts and by electronic signature, each of which is deemed an original.\n\nREDWOOD HOLLOW CAPITAL LLC\nBy: ________  Name: Owen Castellanos  Title: Managing Member  Date: ________\n\n[TAKAHARA SIGNATURE BLOCK - TO BE COMPLETED]" },
    { label: "Email from Devin Ruiz", content: "From: Devin Ruiz\nTo: Legal Assistant\nDate: 12/09/2026\nSubject: NDA\n\nMidori's at the plant all day. Can you add me as the signer for Takahara? She texted me 'ok' this morning. Also I'm putting today's date in so it's all set." }
  ],
  steps: [
    { t: "form", portal: "Document assembly · training mock-up", host: "legaldesk.lsh-training.example/docs/redwood-nda/signature-block", form: "Signature block · Takahara Cold Brew Co., LLC",
      q: "Complete the company's signature block on the signature page.",
      submit: "Save the signature block →",
      fields: [
        Object.assign({ sec: "The company", label: "Entity name" }, LLC, { why: "The company is the party: its exact legal name." }),
        { label: "Description", kind: "select", options: ["a California limited liability company", "a Nevada corporation", "a sole proprietorship"], answer: "a California limited liability company", why: "Takahara Cold Brew Co., LLC is a California LLC." },
        { sec: "The person signing for it", label: "By:", kind: "radio", options: ["A blank line for the signature", "Midori's name typed on the line"], answer: "A blank line for the signature", why: "She signs on the By: line; her name goes on the Name: line." },
        { label: "Name", re: "^midori\\s+takahara$", answer: "Midori Takahara", why: "Atty. Ashford's email: Midori signs." },
        { label: "Title", re: "^managing\\s+member$", answer: "Managing Member" },
        { label: "Date", kind: "radio", options: ["Left blank: filled in when she signs", "12/09/2026, typed in now"], answer: "Left blank: filled in when she signs", why: "Date lines stay blank (Atty. Ashford's email)." }
      ] },
    { t: "choice", q: "Devin asks to be added as Takahara's signer because Midori texted him 'ok'. What do you do?",
      options: [
        { a: "Keep Midori as the signer, tell Devin Atty. Ashford has set who signs, and forward his email to her", ok: true, fb: "Who has authority to bind the LLC is the attorney's determination, and she has made it: Midori signs. A text saying 'ok' doesn't change that; anything new goes to her." },
        { a: "Add Devin: Midori approved it by text", ok: false, fb: "Atty. Ashford said Devin does not sign. A text from Midori isn't authority you can rely on to override her instruction." },
        { a: "Add both Midori and Devin, to be safe", ok: false, fb: "Only the authorized signer signs for the company." },
        { a: "Tell Devin an operations manager can never sign contracts", ok: false, fb: "That's legal advice, and too broad. Route it to Atty. Ashford." }
      ] },
    { t: "form", portal: "E-signature · training mock-up", host: "esign.example/envelopes/new", form: "New envelope · Redwood_Takahara_Mutual_NDA_Final_120926",
      q: "Set up the envelope as Atty. Ashford asked, and save it as a draft.",
      after: "The envelope waits for Atty. Ashford to review and send it.",
      fields: [
        { sec: "Recipients", label: "Signers", kind: "checks", options: ["Midori Takahara, Managing Member, for Takahara", "Owen Castellanos, Managing Member, for Redwood", "Devin Ruiz, Operations Manager", "Victoria Ashford"], answer: ["Midori Takahara, Managing Member, for Takahara", "Owen Castellanos, Managing Member, for Redwood"], why: "One authorized signer per party. Atty. Ashford is copied, not a signer." },
        { label: "Receives a copy (CC)", kind: "select", options: ["Victoria Ashford", "Devin Ruiz", "Nobody"], answer: "Victoria Ashford", why: "Atty. Ashford asked to be copied." },
        { sec: "Signing", label: "Date fields", kind: "radio", options: ["Date signed, filled in by the platform", "Typed in by the sender"], answer: "Date signed, filled in by the platform" },
        { label: "Electronic signatures and counterparts", kind: "radio", options: ["Allowed by Section 6", "Not addressed: send paper originals"], answer: "Allowed by Section 6", why: "Section 6." },
        { sec: "Save", label: "Envelope status", kind: "radio", options: ["Save as a draft for Atty. Ashford to send", "Send now"], answer: "Save as a draft for Atty. Ashford to send", why: "Atty. Ashford sends it." }
      ] },
    { t: "choice", q: "Two days later both signatures are in. Redwood's analyst emails: 'Great, NDA's done. Please send the P&L, the recipe and the customer list today.' What do you do?",
      options: [
        { a: "Save the executed NDA to the file and the NDA log, and send the analyst's request to Atty. Ashford: she decides what is shared, and when", ok: true, fb: "A signed NDA protects what is shared; it doesn't decide what to share. Client financials, recipes and customer lists stay in the file until Atty. Ashford says who gets them." },
        { a: "Send all three: the NDA is signed now", ok: false, fb: "What the company discloses to an investor, especially its recipe and customer list, is Atty. Ashford's call with the client, not yours." },
        { a: "Send only the P&L: it is the least sensitive", ok: false, fb: "Any disclosure needs Atty. Ashford's approval." },
        { a: "Ask Midori whether to send them, and do what she says", ok: false, fb: "Atty. Ashford decides what goes out from the file. Route it to her." }
      ] }
  ]
}
);
})();
