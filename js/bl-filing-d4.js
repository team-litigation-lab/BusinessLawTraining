/* ============================================================
   🗂 The Filing Desk: Day 4's hands-on filings, on the Valdivia Provisions file (The Valdivia File).

   The Practice Lab's activities ask what to do; here the trainee does it, on mock portals, field by field, from the
   📁 Case file, the way a legal assistant prepares a filing for the attorney to review, sign and submit:
     F1  E-filing the Crestline complaint            the e-filing service provider's portal
     F2  Proof of service and the response date      the court-forms drafting screen, and the firm calendar
     F3  UCC-3 termination of Harborview's UCC-1     the state UCC portal (record lookup, then the amendment)
     F4  Post-closing Statement of Information        the state business portal, and the post-closing checklist

   Each is a scenario of bl4-sim (js/bl-practice.js) marked "filing": js/bl-lab.js lists them under the day's
   activities as the 🗂 Filing Desk, graded and saved like an activity but not part of the lab's score. Their "form"
   steps are drawn by js/cs-practice.js (each field a point) on the Legal Desk (js/bl-desk.js).

   The portals are training mock-ups (no real agency's or provider's site, name or branding); nothing typed is sent
   anywhere. Rules and fees checked December 2026: Code Civ. Proc. 85 and form CM-010 (Rev. July 1, 2026: unlimited
   is over $35,000; rule 3.740 collections cases are $35,000 or less); the Statewide Civil Fee Schedule effective
   January 1, 2026 ($435 first paper, unlimited civil, Gov. Code 70611); LASC form LACIV 109 (mandatory); Cal. Rules
   of Court 1.10, 3.110(b) and (d), 3.221(c); form POS-010; Code Civ. Proc. 412.20 and 12a; Code Civ. Proc.
   2030.020(b); Cal. Com. Code 9513(c) and 9509; the Secretary of State's UCC forms and fees page (UCC filings
   online $5, paper $10-$20); form SI-550 (all three officers required; $25 yearly); IRS Form 8822-B (a change of
   responsible party is reported within 60 days). All clients, firms, people and cases are fictional.
   ============================================================ */
(function(){
const lab = (window.CS_PRACTICE || {})["bl4-sim"];
if(!lab || lab.scenarios.some((s) => s.filing)) return;

const VPI = { re: "^valdivia\\s+provisions,?\\s+(inc\\.?|incorporated)(,?\\s+a\\s+california\\s+corporation)?$", answer: "Valdivia Provisions, Inc." };
const CRESTLINE = { re: "^crestline\\s+distribution\\s+partners,?\\s+(llc|l\\.\\s?l\\.\\s?c\\.?)(,?\\s+a\\s+nevada\\s+limited\\s+liability\\s+company)?$", answer: "Crestline Distribution Partners, LLC, a Nevada limited liability company" };
const date = (m, d, y, name) => ({ re: `^(0?${m}/0?${d}/${y}|${name}\\s+0?${d},?\\s+${y}|${y}\\s*-\\s*0?${m}\\s*-\\s*0?${d})$`, answer: `${String(m).padStart(2, "0")}/${String(d).padStart(2, "0")}/${y}`, hint: "MM/DD/YYYY" });
const EFILE = "Court e-filing · training mock-up";
const CAL = "Firm calendar · Valdivia Provisions, Inc.";
const UCC = "State UCC Portal · training mock-up";
const STATE_PORTAL = "State Business Portal · training mock-up";
const UCC_NO = "22-8841207731";
const UCC_RE = "^(file\\s*(no\\.?|number)?\\s*)?22\\s*-\\s*8841207731$";

lab.scenarios.push(
/* ---------------- F1: E-filing the Crestline complaint ---------------- */
{
  filing: true,
  title: "E-file the Crestline Complaint",
  minutes: 12,
  brief: ["Set up the e-filing submission for Valdivia Provisions, Inc. v. Crestline Distribution Partners, LLC, for Atty. Ashford to approve."],
  task: "It is Monday, December 7, 2026, 10:00 a.m. The Crestline complaint is final and Atty. Ashford signs it this afternoon. Set up the submission in the firm's e-filing service provider's portal from the 📁 Case file and save it as a draft. Atty. Ashford approves it and the provider submits it on Tuesday, December 8: you do not file it.",
  exhibits: [
    { label: "Email from Atty. Ashford (9:20 a.m.)", content: "From: Victoria Ashford\nTo: Legal Assistant\nDate: 12/07/2026 9:20 a.m.\nRe: Valdivia v. Crestline - e-filing\n\nThe complaint is final; I will sign it after lunch. Please set up the submission in our e-filing provider's portal and save it as a draft for me. The provider submits it tomorrow, Tuesday 12/08, once I approve it.\n\nCourt: Los Angeles Superior Court, Stanley Mosk Courthouse. Unlimited civil. The caption names the parties exactly as in the complaint: Valdivia Provisions, Inc., a California corporation, plaintiff, v. Crestline Distribution Partners, LLC, a Nevada limited liability company, defendant. We demand $63,200.00 plus interest and costs (breach of contract and common counts; we are the seller).\n\nInclude everything the court needs with the first paper, and the summons for the clerk to issue. Pay the first-paper fee from the firm account. No proof of service yet: Metro Legal serves after the court issues the summons." },
    { label: "bizfile Online search result (printout)", content: "CALIFORNIA SECRETARY OF STATE - bizfile Online - Business Search\nSearch term: Crestline\n\nEntity name: CRESTLINE DISTRIBUTION PARTNERS, LLC\nEntity type: Limited Liability Company - Out of State\nFormed in: NEVADA\nStatus: Active\nCA registration date: 06/14/2021\nPrincipal address: 3300 Harbor Gateway Drive, Carson, CA 90746\nAgent for service of process: Pacific Agent Services, Inc. (1505 corporation agent)\n\nNote in file: Every invoice and purchase order is addressed to 'Crestline Distributing'. No entity by that name appears in the search." },
    { label: "Text message from Desmond Pike (CFO)", content: "Desmond Pike · Mon 12/07 9:48 AM\nSince you're typing in the parties anyway: add Rick Abernathy personally, and 'Crestline Distributing' since that's what's on all our invoices. And if it's ready, can't it go in today instead of tomorrow?" }
  ],
  steps: [
    { t: "form", portal: EFILE, host: "efile.court.example/new-case/1", form: "New case · Step 1 of 2 · Court and parties",
      q: "Step 1: the court, the case category and type, and the parties. Fill it in from the 📁 Case file.",
      submit: "Save step 1 →",
      fields: [
        { sec: "1. Court", label: "Court", kind: "select", options: ["Superior Court of California, County of Los Angeles", "U.S. District Court, Central District of California", "Superior Court of California, County of Orange"], answer: "Superior Court of California, County of Los Angeles", why: "Atty. Ashford's email: Los Angeles Superior Court. It is a state-court case, so it is not filed through the federal courts' CM/ECF." },
        { label: "Courthouse", kind: "select", options: ["Stanley Mosk Courthouse", "Small claims court", "Appellate division"], answer: "Stanley Mosk Courthouse" },
        { label: "Case category", kind: "radio", options: ["Unlimited civil (amount demanded exceeds $35,000)", "Limited civil ($35,000 or less)"], answer: "Unlimited civil (amount demanded exceeds $35,000)", why: "Since January 1, 2024 a limited civil case is $35,000 or less (Code Civ. Proc. 85). $63,200 is over that, so the case is unlimited, as Atty. Ashford said." },
        { label: "Case type (Civil Case Cover Sheet, CM-010)", kind: "select", options: ["Breach of contract/warranty (06)", "Rule 3.740 collections (09)", "Commercial unlawful detainer (31)", "Auto tort (22)"], answer: "Breach of contract/warranty (06)", why: "A seller suing a buyer for breach of contract fits 'Breach of contract/warranty (06)' (its examples include 'Contract/Warranty Breach-Seller Plaintiff'). A rule 3.740 collections case is for $35,000 or less, so not this one." },
        Object.assign({ sec: "2. Parties (as in the caption)", label: "Plaintiff" }, VPI, { answer: "Valdivia Provisions, Inc., a California corporation", why: "The client's exact legal name, as in the caption." }),
        Object.assign({ label: "Defendant" }, CRESTLINE, { why: "The exact registered name from bizfile Online, as in the caption. 'Crestline Distributing' is only the name on the invoices; adding it is Atty. Ashford's call." })
      ] },
    { t: "choice", q: "Desmond Pike texts: add Rick Abernathy personally and 'Crestline Distributing' as defendants, and file today instead of tomorrow. What do you do?",
      options: [
        { a: "Keep the parties exactly as in the complaint Atty. Ashford signs, tell Desmond she will discuss both with him, and send her his requests (the owner, the trade name and the timing) before she approves the draft", ok: true, fb: "Right. Who is sued is a legal decision Atty. Ashford has already said is hers (her email on suing Rick Abernathy), and the e-filing parties must match the signed complaint. You log the requests and route them." },
        { a: "Add Rick Abernathy and 'Crestline Distributing' in the portal: the client asked, and more defendants means more chances to collect", ok: false, fb: "That changes the lawsuit. Whom to sue is the attorney's decision, and the portal's parties must match the complaint she signs." },
        { a: "Add only 'Crestline Distributing', since it is on the invoices", ok: false, fb: "Even the trade name is Atty. Ashford's call (the course's caption step flags it for her). Don't change the parties on your own." },
        { a: "Submit it today to please the client and tell Atty. Ashford afterwards", ok: false, fb: "Nothing is filed without the attorney's approval. She decides when it goes in; you pass on Desmond's request." }
      ] },
    { t: "form", portal: EFILE, host: "efile.court.example/new-case/2", form: "New case · Step 2 of 2 · Documents and fees",
      q: "Step 2: the documents in the packet, the amount demanded and the fee. Then save the draft for Atty. Ashford.",
      after: "The draft waits for Atty. Ashford to approve; the provider submits it on Tuesday, December 8.",
      fields: [
        { sec: "3. Documents", label: "Upload with the first filing", kind: "checks", options: ["Complaint", "Civil Case Cover Sheet (CM-010)", "Civil Case Cover Sheet Addendum and Statement of Location (LACIV 109)", "Summons (SUM-100), for the clerk to issue", "Proof of Service of Summons (POS-010)", "Special interrogatories to Crestline"], answer: ["Complaint", "Civil Case Cover Sheet (CM-010)", "Civil Case Cover Sheet Addendum and Statement of Location (LACIV 109)", "Summons (SUM-100), for the clerk to issue"], why: "The complaint, the cover sheet and (in Los Angeles) its mandatory addendum, LACIV 109, plus the summons to issue. The proof of service comes after service; discovery is served later." },
        { label: "Amount demanded", re: "^\\$?\\s*63,?200(\\.00)?$", answer: "$63,200.00", hint: "$", why: "Atty. Ashford's email: $63,200.00 (plus interest and costs)." },
        { sec: "4. Fees", label: "First-paper filing fee", kind: "select", options: ["$370", "$435", "$1,435", "No fee"], answer: "$435", why: "A complaint in an unlimited civil case costs $435 (Gov. Code 70611, statewide fee schedule effective January 1, 2026; Los Angeles has no local surcharge). $370 is a limited case over $10,000. The provider's own charges are separate." },
        { label: "Submission", kind: "radio", options: ["Save as a draft for Atty. Ashford to review and approve", "Submit to the court now"], answer: "Save as a draft for Atty. Ashford to review and approve", why: "You prepare; the attorney approves and the provider submits on 12/08." }
      ] },
    { t: "order", q: "Put what happens next in order, from the draft to service.",
      items: [
        "Atty. Ashford reviews and signs the complaint and approves the draft submission",
        "The provider submits the packet and the $435 fee to the court on Tuesday, December 8",
        "The court accepts the filing, assigns the case number and issues the summons",
        "Send the conformed summons, complaint, cover sheet and addendum, and the court's ADR package to Metro Legal Process to serve Crestline's registered agent personally"
      ] }
  ]
},
/* ---------------- F2: Proof of service and the response date ---------------- */
{
  filing: true,
  title: "Prove Service and Docket the Response",
  minutes: 10,
  brief: ["Prepare the proof of service of summons (POS-010) from the process server's report, and calendar the response date and the filing deadline."],
  task: "It is Friday, December 11, 2026. The court filed the complaint on December 8 and Metro Legal Process served Crestline's registered agent yesterday. Atty. Ashford wants the proof of service of summons prepared for the process server to sign, and the deadlines on the calendar. Work from the 📁 Case file.",
  exhibits: [
    { label: "Court notice: filing accepted", content: "COURT E-FILING - Filing accepted (training mock-up)\nCase No.: 26STCV41872\nCourt: Superior Court of California, County of Los Angeles - Stanley Mosk Courthouse\nCase: VALDIVIA PROVISIONS, INC. v. CRESTLINE DISTRIBUTION PARTNERS, LLC\nCase type: Unlimited civil - Breach of contract/warranty (06)\nFiled: 12/08/2026\nIssued: Summons (SUM-100)\nAlso available: ADR information package; Notice of Case Assignment" },
    { label: "Metro Legal Process: service report", content: "METRO LEGAL PROCESS - Service report\nCase: Valdivia Provisions, Inc. v. Crestline Distribution Partners, LLC, No. 26STCV41872\nParty to be served: Crestline Distribution Partners, LLC\nServed: Thursday 12/10/2026 at 2:15 p.m.\nManner: Personal delivery\nTo: Tamsin Reyes, service of process specialist, authorized to accept service for Pacific Agent Services, Inc., registered agent for service of process for the defendant\nAddress: 2405 Wilshire Boulevard, Suite 900, Los Angeles, CA 90057\nDocuments: Summons; Complaint; Civil Case Cover Sheet and Addendum (LACIV 109); ADR information package; Notice of Case Assignment\nServer: Oscar Lindqvist, registered California process server (employee), Los Angeles County\nFee: $95.00\nThe signed proof of service will follow once your draft is received." },
    { label: "Email from Atty. Ashford (8:30 a.m.)", content: "From: Victoria Ashford\nTo: Legal Assistant\nDate: 12/11/2026 8:30 a.m.\nRe: Valdivia v. Crestline - service\n\nGood news: Crestline was served yesterday. Please draft the POS-010 from Metro's report and send it to Metro for their server to review and sign. I will file it once it comes back signed.\n\nCalendar Crestline's response date under the California 30-day rule, and the outside date for filing our proof of service. If Crestline or a lawyer for them calls about more time, take a message for me: don't agree to anything." }
  ],
  steps: [
    { t: "form", portal: "Court forms · training mock-up", host: "forms.court.example/pos-010/draft", form: "Proof of Service of Summons (POS-010) · Draft",
      q: "Draft the proof of service from Metro Legal's report.",
      submit: "Save the draft",
      fields: [
        { sec: "2. Documents served", label: "Copies served of", kind: "checks", options: ["Summons", "Complaint", "ADR information package", "Special interrogatories"], answer: ["Summons", "Complaint", "ADR information package"], why: "As in the report (the ADR package is served with the complaint: Cal. Rules of Court 3.221(c)). No discovery yet: a plaintiff waits 10 days after service of the summons (Code Civ. Proc. 2030.020(b))." },
        Object.assign({ sec: "3. Party served", label: "a. Party served (as named on the documents)" }, CRESTLINE, { answer: "Crestline Distribution Partners, LLC", why: "The defendant, named as on the summons. Pacific Agent Services only accepted service for it." }),
        { label: "b. Person served on the party's behalf", re: "^tamsin\\s+reyes\\b", answer: "Tamsin Reyes, authorized to accept service for Pacific Agent Services, Inc., registered agent", hint: "Name, and relationship to the party", why: "The person who actually took the papers, and why she could: she accepts service for the registered agent." },
        { label: "4. Address where the party was served", re: "^2405\\s+wilshire\\s+(blvd\\.?|boulevard)\\b", answer: "2405 Wilshire Boulevard, Suite 900, Los Angeles, CA 90057", why: "The registered agent's office, from the report, not Crestline's Carson address." },
        { sec: "5. Manner of service", label: "I served the party", kind: "radio", options: ["By personal service", "By substituted service", "By mail and acknowledgment of receipt"], answer: "By personal service", why: "The server personally delivered the papers to a person authorized to receive service for the party." },
        Object.assign({ label: "Date of service" }, date(12, 10, 2026, "december"), { why: "Thursday, December 10, 2026, from the report. The response time runs from this date." })
      ] },
    { t: "choice", q: "The draft is ready. Who signs the proof of service under penalty of perjury?",
      options: [
        { a: "Oscar Lindqvist, the registered process server who served the papers", ok: true, fb: "Right. The person who served the papers, at least 18 and not a party, declares under penalty of perjury what they did. You send him the draft through Metro to review and sign; Atty. Ashford files it." },
        { a: "You, since you prepared it", ok: false, fb: "You didn't serve the papers, so you can't declare that you did." },
        { a: "Atty. Ashford, as attorney of record", ok: false, fb: "She files it, but the server signs it: only the person who served can swear to the service." },
        { a: "Lucía Valdivia, for the plaintiff", ok: false, fb: "A party can't serve the summons, and she didn't. The server signs." }
      ] },
    { t: "form", portal: CAL, host: "legaldesk.lsh-training.example/calendar/new", form: "New litigation deadlines · No. 26STCV41872",
      q: "Calendar the response date and the outside date for filing the proof of service. The complaint was filed Tuesday, December 8; service was Thursday, December 10.",
      submit: "Save to the calendar",
      fields: [
        Object.assign({ label: "Crestline's response due" }, date(1, 11, 2027, "january"), { why: "30 days after personal service (Code Civ. Proc. 412.20): December 10 plus 30 is Saturday, January 9, 2027, so it moves to the next court day, Monday, January 11 (Code Civ. Proc. 12a)." }),
        Object.assign({ label: "File the proof of service by (outside date)" }, date(2, 8, 2027, "february"), { why: "Proofs of service must be filed within 60 days after the complaint was filed (Cal. Rules of Court 3.110(b)): December 8 plus 60 is Saturday, February 6, 2027, so it moves to Monday, February 8 (rule 1.10). File it as soon as it comes back signed." }),
        { label: "Reminders", kind: "select", options: ["On the due date only", "7 days and 1 day before each date"], answer: "7 days and 1 day before each date", why: "A same-day reminder leaves no time to act." }
      ] },
    { t: "choice", q: "January 4, 2027: a lawyer who says she now represents Crestline calls. She asks for a 15-day extension to respond and wants your OK today. Lucía told you last week: 'No favors for Crestline.' What do you do?",
      options: [
        { a: "Take her name, contact details and the request, tell her Atty. Ashford will get back to her, and send it to Atty. Ashford right away with the January 11 date and Lucía's comment", ok: true, fb: "Right. The parties may agree to one 15-day extension without the court (Cal. Rules of Court 3.110(d)), but whether to agree is Atty. Ashford's decision, and she told you not to agree to anything. Lucía's view goes to her too." },
        { a: "Agree: one 15-day extension is allowed without the court anyway", ok: false, fb: "It is allowed by stipulation, but agreeing binds the client. That is the attorney's call, and she told you not to agree to anything." },
        { a: "Refuse, because Lucía said no favors", ok: false, fb: "Answering for the client is the attorney's job. Pass the request and Lucía's comment to Atty. Ashford." },
        { a: "Tell her Crestline will be in default on January 11 if nothing is filed", ok: false, fb: "That is a legal statement to opposing counsel. Take a message for Atty. Ashford." }
      ] }
  ]
},
/* ---------------- F3: UCC-3 termination ---------------- */
{
  filing: true,
  title: "Terminate Harborview's UCC-1",
  minutes: 10,
  brief: ["Confirm Harborview's financing statement on the state UCC portal and prepare the UCC-3 termination after the closing payoff."],
  task: "It is Monday, March 1, 2027. The sale closed on Friday, February 26, and the Harborview line of credit was paid off from the closing funds. Atty. Ashford wants the UCC-3 termination of Harborview's UCC-1 prepared online for her review. Look up the record, then prepare the amendment from the 📁 Case file. You do not submit it.",
  exhibits: [
    { label: "Harborview payoff letter (excerpt)", content: "HARBORVIEW COMMERCIAL BANK - Payoff letter (excerpt)\nDate: 02/22/2027\nBorrower: Valdivia Provisions, Inc.\nPayoff amount, good through 02/26/2027: $1,846,210.37\n\nUpon our receipt of the payoff amount in immediately available funds, all obligations under the line of credit are satisfied, our commitment to lend ends, and Valdivia Provisions, Inc. or its counsel is authorized to file a UCC-3 termination statement for financing statement File No. 22-8841207731 filed with the California Secretary of State.\n\nKatrina Osei, Vice President, Commercial Lending" },
    { label: "Email from Harborview (02/26, 3:42 p.m.)", content: "From: Katrina Osei, Harborview Commercial Bank\nTo: Victoria Ashford\nDate: 02/26/2027 3:42 p.m.\nRe: Valdivia payoff\n\nConfirming receipt of the payoff wire today in the full amount. The line is closed. You may file the termination per our payoff letter." },
    { label: "UCC search summary (from the file)", content: "UCC search summary (California SOS, through 11/27/2026)\n1. File No. 22-8841207731 | filed 03/14/2022 | Secured party: Harborview Commercial Bank | Debtor: Valdivia Provisions, Inc. | Collateral: all assets | Status: ACTIVE | Lapse: 03/14/2027\n2. File No. 19-7210048856 | Dynamo Equipment Finance LLC | LAPSED 05/02/2024\n3. File No. 25-0937716604 | filed 07/21/2025 | Secured party: Westline Packaging Supply, Inc. | Debtor: 'Halverson Provisions Inc' | Collateral: inventory supplied by secured party and proceeds | Status: ACTIVE | Lapse: 07/21/2030" },
    { label: "Email from Atty. Ashford (03/01, 8:50 a.m.)", content: "From: Victoria Ashford\nTo: Legal Assistant\nDate: 03/01/2027 8:50 a.m.\nRe: Valdivia - Harborview termination\n\nHarborview has confirmed the payoff and its letter authorizes us to file the termination. Please pull up the record online, confirm it is the right one, and prepare the UCC-3 termination as a draft for me. I will submit it and pay the fee. After it is accepted, it goes in the closing binder and the UCC tracker." }
  ],
  steps: [
    { t: "form", portal: UCC, host: "ucc-portal.state.example/search/file-number", form: "UCC record lookup · Search by file number",
      q: "Look up the financing statement and confirm its details before you amend it.",
      submit: "Confirm the record →",
      fields: [
        { sec: "Search", label: "Initial financing statement file number", re: UCC_RE, answer: UCC_NO, hint: "File No.", why: "From the payoff letter and the search summary: Harborview's UCC-1." },
        Object.assign({ sec: "Record found", label: "Date filed" }, date(3, 14, 2022, "march"), { why: "Filed March 14, 2022, per the search summary." }),
        Object.assign({ label: "Debtor" }, VPI, { why: "The debtor named on the UCC-1." }),
        { label: "Secured party of record", re: "^harborview\\s+commercial\\s+bank$", answer: "Harborview Commercial Bank" },
        Object.assign({ label: "Lapse date" }, date(3, 14, 2027, "march"), { why: "Five years after filing: March 14, 2027. The termination should be filed now, not left to lapse." })
      ] },
    { t: "choice", q: "Summit Ridge's counsel emails: 'While you're at it, terminate the Westline filing against Halverson Provisions Inc on the same UCC-3. It's clearly a mistake.' What do you do?",
      options: [
        { a: "Prepare only the Harborview termination, and send the Westline request to Atty. Ashford: Harborview authorized a termination of its own filing only, and a UCC-3 amends one financing statement", ok: true, fb: "Right. An amendment may be filed only if the secured party of record authorizes it (Cal. Com. Code 9509). Harborview's letter covers File No. 22-8841207731 only. What to do about Westline's filing (asking Westline, a signed demand under Com. Code 9513(c)) is Atty. Ashford's call." },
        { a: "Add Westline's file number to the same UCC-3: the buyer's counsel asked and it is clearly a mistake", ok: false, fb: "Westline hasn't authorized anything, and a UCC-3 amends one financing statement. Filing an unauthorized termination is a serious problem. Route it." },
        { a: "Prepare a second UCC-3 terminating Westline's filing for Atty. Ashford to sign", ok: false, fb: "Without Westline's authorization there is nothing to terminate on its behalf. The approach is the attorney's decision." },
        { a: "Tell Summit Ridge's counsel the Westline filing doesn't matter because of the misspelled name", ok: false, fb: "That is a legal opinion, given to the other side. Route the request to Atty. Ashford." }
      ] },
    { t: "form", portal: UCC, host: "ucc-portal.state.example/file/ucc-3", form: "UCC Financing Statement Amendment (UCC-3) · Draft",
      q: "Prepare the termination. Then save the draft for Atty. Ashford.",
      after: "The draft waits for Atty. Ashford to review, submit and pay.",
      fields: [
        { sec: "1a. Initial financing statement", label: "File number", re: UCC_RE, answer: UCC_NO },
        { sec: "2-8. Type of amendment", label: "This amendment is a", kind: "radio", options: ["Termination", "Continuation", "Assignment", "Amendment (collateral or party change)"], answer: "Termination", why: "The loan is paid and the commitment ended: Harborview authorized a termination. A continuation would extend the filing five more years." },
        { sec: "9. Authorizing secured party", label: "Name of the secured party of record authorizing this amendment", re: "^harborview\\s+commercial\\s+bank$", answer: "Harborview Commercial Bank", why: "The amendment is authorized by the secured party of record, Harborview, in its payoff letter, even though the firm prepares it." },
        { sec: "Filing", label: "File with", kind: "select", options: ["California Secretary of State", "Los Angeles County Recorder", "Delaware Secretary of State"], answer: "California Secretary of State", why: "With the same office as the original UCC-1: the debtor is a California corporation. Summit Ridge being a Delaware corporation doesn't change where Valdivia's lien was filed." },
        { label: "Filing fee", kind: "select", options: ["No fee", "$5", "$10", "$20"], answer: "$5", why: "The Secretary of State charges $5 for a UCC filing made online. On paper a UCC-3 is $10 (2 pages or less) or $20 (3 or more)." }
      ] }
  ]
},
/* ---------------- F4: Post-closing Statement of Information and records ---------------- */
{
  filing: true,
  title: "Update the Statement of Information",
  minutes: 12,
  brief: ["Prepare Valdivia's updated Statement of Information (Form SI-550) after the closing, and the post-closing records checklist."],
  task: "It is Monday, March 1, 2027. Summit Ridge Brands, Inc. bought 100% of Valdivia's stock on Friday, February 26. Valdivia keeps its name and stays a California corporation. The new board has acted by unanimous written consent. Prepare the updated Statement of Information for Atty. Ashford's review and work through the post-closing records, from the 📁 Case file.",
  exhibits: [
    { label: "Unanimous written consent of the board (02/26/2027)", content: "VALDIVIA PROVISIONS, INC., a California corporation\nACTION BY UNANIMOUS WRITTEN CONSENT OF THE BOARD OF DIRECTORS\nEffective 02/26/2027, after the closing\n\nThe directors, Hollis Brandt and Renata Okafor (elected by the sole shareholder, Summit Ridge Brands, Inc., on 02/26/2027, after Lucía Valdivia and Desmond Pike resigned as directors), resolve:\n1. Officers: Hollis Brandt, Chief Executive Officer; Renata Okafor, Secretary; Desmond Pike, Chief Financial Officer. Lucía Valdivia's resignation as Chief Executive Officer and Secretary is accepted.\n2. The amended and restated bylaws are adopted.\n3. The officers may change the signers on the company's bank accounts.\nPrincipal office (unchanged): 1840 Mesquit Street, Los Angeles, CA 90021." },
    { label: "Email from Atty. Ashford (03/01, 9:10 a.m.)", content: "From: Victoria Ashford\nTo: Legal Assistant\nDate: 03/01/2027 9:10 a.m.\nRe: Valdivia - post-closing\n\nPlease prepare an updated Statement of Information for Valdivia (Entity No. 4027519) on the state portal, showing the new officers and directors from the 02/26 consent, as a draft for my review. The agent for service stays as it is.\n\nThe IRS responsible party changes from Lucía to Hollis Brandt as of the closing, 02/26: calendar the Form 8822-B.\n\nThen work through the post-closing records checklist." },
    { label: "Text message from Lucía Valdivia", content: "Lucía Valdivia · Mon 03/01 10:05 AM\nCongrats to all of us! Quick favor: I'm consulting for Summit Ridge for six months. Could you email me a copy of the minute book and the closing binder for my records?" }
  ],
  steps: [
    { t: "form", portal: STATE_PORTAL, host: "business-portal.state.example/file/si-550", form: "Statement of Information · Stock Corporation (Form SI-550) · Draft",
      q: "Fill in the updated Statement of Information from the board consent and Atty. Ashford's email.",
      fields: [
        Object.assign({ sec: "1. The corporation", label: "Corporation name" }, VPI, { why: "Valdivia keeps its name: the exact name on record, Valdivia Provisions, Inc. Not Summit Ridge's name." }),
        { label: "Entity number", re: "^4027519$", answer: "4027519", hint: "7 digits", why: "From Atty. Ashford's email." },
        { sec: "4. Officers (all three are required)", label: "Chief Executive Officer", re: "^hollis\\s+brandt$", answer: "Hollis Brandt", why: "The consent appoints Hollis Brandt CEO; Lucía resigned." },
        { label: "Secretary", re: "^renata\\s+okafor$", answer: "Renata Okafor" },
        { label: "Chief Financial Officer", re: "^desmond\\s+pike$", answer: "Desmond Pike", why: "Desmond stays on as CFO under the consent, though he resigned as a director." },
        { sec: "5. Directors", label: "Directors listed", kind: "checks", options: ["Hollis Brandt", "Renata Okafor", "Desmond Pike", "Lucía Valdivia"], answer: ["Hollis Brandt", "Renata Okafor"], why: "The new board is Hollis Brandt and Renata Okafor. Lucía and Desmond resigned as directors." }
      ] },
    { t: "choice", q: "Summit Ridge's in-house counsel emails: 'List only the CEO for now and leave Secretary and CFO blank until we finish our org chart.' What do you do?",
      options: [
        { a: "Keep all three officers as the 02/26 consent appoints them, and send the request to Atty. Ashford: the form requires a CEO, a Secretary and a CFO, and the consent already names them", ok: true, fb: "Right. Form SI-550 says the corporation must list all three officers, and the board has appointed them. If Summit Ridge wants different officers, that takes new board action, and how to handle it is Atty. Ashford's call." },
        { a: "Leave Secretary and CFO blank, as the new owner asked", ok: false, fb: "The form requires all three officers, and the consent names them. A blank isn't an option; route the request." },
        { a: "List Lucía as Secretary until Summit Ridge decides", ok: false, fb: "Lucía resigned. Listing her would make a public filing false." },
        { a: "Hold the Statement of Information until Summit Ridge finishes its org chart, without telling anyone", ok: false, fb: "Don't sit on a filing the attorney asked for. Tell Atty. Ashford about the request and let her decide." }
      ] },
    { t: "form", portal: "Post-closing checklist · Valdivia Provisions, Inc.", host: "legaldesk.lsh-training.example/matters/valdivia/post-closing", form: "Post-closing records checklist",
      q: "Work through the post-closing records and calendar the IRS change. The closing date was Friday, February 26, 2027.",
      submit: "Save the checklist",
      fields: [
        { sec: "Minute book", label: "Insert in the minute book", kind: "checks", options: ["The executed stock purchase agreement", "The 02/26 board consent and resignations", "The amended and restated bylaws", "Lucía's personal tax questions"], answer: ["The executed stock purchase agreement", "The 02/26 board consent and resignations", "The amended and restated bylaws"], why: "The company's closing records go in. Lucía's tax questions are hers, not the company's." },
        { sec: "Stock ledger and cap table", label: "After closing they show", kind: "radio", options: ["Summit Ridge Brands, Inc. owning 100% of the shares", "The same holders until the next board meeting", "Lucía Valdivia owning 42%"], answer: "Summit Ridge Brands, Inc. owning 100% of the shares", why: "Summit Ridge bought all of the stock at closing: it is now the sole shareholder." },
        Object.assign({ sec: "IRS", label: "Form 8822-B (change of responsible party) due by" }, date(4, 27, 2027, "april"), { why: "Within 60 days of the change: February 26 plus 60 is Tuesday, April 27, 2027 (2 days left in February, 31 in March, 27 in April)." }),
        { sec: "Liens", label: "Harborview UCC-3 termination", kind: "select", options: ["Drafted: once accepted, add it to the binder and the UCC tracker", "Not needed: the UCC-1 lapses on March 14 anyway", "Left to Summit Ridge's counsel"], answer: "Drafted: once accepted, add it to the binder and the UCC tracker", why: "Atty. Ashford asked for the termination; once accepted it goes in the binder and the tracker." }
      ] },
    { t: "choice", q: "Lucía asks you to email her the minute book and the closing binder for her records. What do you do?",
      options: [
        { a: "Tell Lucía you will check with Atty. Ashford, and send her the request: after the closing the company belongs to Summit Ridge, and who may receive its records is the attorney's call", ok: true, fb: "Right. The firm's client is the company, which Summit Ridge now owns. Whether Lucía, now a former officer and consultant, may have its records is a legal and confidentiality question for Atty. Ashford." },
        { a: "Email them: she was CEO and founded the company", ok: false, fb: "She no longer runs or owns the company. Sending its records is not your decision." },
        { a: "Email the closing binder only, since she signed most of it", ok: false, fb: "It is still the company's file. Ask Atty. Ashford first." },
        { a: "Tell Lucía she has no right to the records", ok: false, fb: "That is legal advice, and it may be wrong. Route the request." }
      ] }
  ]
}
);
})();
