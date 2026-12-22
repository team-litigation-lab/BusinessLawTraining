/* ============================================================
   🗂 The Filing Desk: Day 2's hands-on filings, on the Fjord & Fern file (The Lindqvist File).

   Same pattern as Day 1 (js/bl-filing.js): each filing is a scenario of bl2-sim (js/bl-practice.js) marked "filing",
   listed by js/bl-lab.js under the day's activities, with "form" steps drawn by js/cs-practice.js on the Legal Desk.
     F1  Stock ledger: Erik's transfer to Annika        the firm's corporate records ledger
     F2  Statement of Information (Form SI-550)         the state business portal, and the compliance calendar
     F3  Trademark application for NORTHFERN            the federal trademark filing system
     F4  Apostille request for the Mexico documents     the state apostille office's request cover sheet

   The portals are training mock-ups (no real agency's site, name or branding); nothing typed is sent anywhere.
   Fees and rules as published by the California Secretary of State (Statement of Information: $25, every year, in the
   six-month window ending with the month of incorporation; apostilles: $20 each, plus $6 special handling per different
   official's signature in person, originals only) and the USPTO fee schedule ($350 per class base application since
   January 2025; $200 per class free-form surcharge; Statement of Use $150 and extension $125 per class), checked
   December 2026. All clients, firms and cases are fictional.
   ============================================================ */
(function(){
const lab = (window.CS_PRACTICE || {})["bl2-sim"];
if(!lab || lab.scenarios.some((s) => s.filing)) return;

const CORP = { re: "^fjord\\s*(&|and)\\s*fern\\s+coffee,?\\s+(inc\\.?|incorporated)$", answer: "Fjord & Fern Coffee, Inc." };
const OFFICE = { re: "^2216\\s+riverside\\s+(dr|dr\\.|drive)\\b", answer: "2216 Riverside Drive", hint: "Street address" };
const D = (m, d, y) => `^(0?${m}/0?${d}/${y}|${["", "january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"][m]} ${d},? ${y}|${y}\\s*-\\s*0?${m}\\s*-\\s*0?${d})$`;
const NUM = (n) => "^" + String(n).replace(/(\d)(?=(\d{3})+$)/g, "$1,?") + "(\\s*shares)?$";
const LEDGER = "Corporate Records Ledger · training mock-up";
const STATE_PORTAL = "State Business Portal · training mock-up";

const LEDGER_NOW = "FJORD & FERN COFFEE, INC. - STOCK LEDGER (training mock-up)\nAuthorized (Articles, 2021): 1,000,000 shares Common Stock\n\nCert | Shareholder | Shares | Class | Issue date | Transfer date | Status\nC-1 | Annika Lindqvist | 600,000 | Common | 03/15/2021 | - | Active\nC-2 | Erik Lindqvist | 300,000 | Common | 03/15/2021 | - | Active\nC-3 | Harbor Lane Ventures LLC | 50,000 | Common | 06/01/2022 | - | Active\nTotal issued: 950,000\n\nAudit trail: ledger built from 'cap table v7', 12/03/2026 (LA). No entries since.";

lab.scenarios.push(
/* ---------------- F1: Stock ledger ---------------- */
{
  filing: true,
  title: "Record the Stock Transfer in the Ledger",
  minutes: 12,
  brief: ["Enter Erik's sale of 50,000 shares to Annika in the stock ledger, cancel his old certificate and issue the new ones, as a draft for Atty. Ashford's sign-off."],
  task: "It is Monday, December 14, 2026. Atty. Ashford has read the bylaws and approved recording Erik's sale of 50,000 shares to Annika. Enter the transfer and the new certificates in the firm's ledger system as a draft from the 📁 Case file. The entries become final only when Atty. Ashford signs off.",
  exhibits: [
    { label: "Email from Atty. Ashford (9:05 a.m.)", content: "From: Victoria Ashford\nTo: Legal Assistant\nDate: 12/14/2026 9:05 a.m.\nRe: F&F - stock ledger entries\n\nI've read the 2021 bylaws and the stock purchase agreement. Nothing in the bylaws stands in the way of Erik's sale to Annika, so please enter it in the ledger now, as of the agreement date. Erik's original certificate came in on Thursday, endorsed. Cancel it and issue two new certificates, numbered in sequence: Annika's 50,000 first, then Erik's remaining shares. Date them today.\n\nPriya stays OFF the ledger. Her 75,000 shares would take us past the 1,000,000 authorized, and I'm preparing an amendment to the articles for board and shareholder approval. Nothing goes on the ledger for her until that is done.\n\nSave everything as a draft. I'll sign off on the final entries." },
    { label: "Stock ledger (current)", content: LEDGER_NOW },
    { label: "Stock purchase agreement (summary)", content: "STOCK PURCHASE AGREEMENT (summary)\nDated: November 24, 2026\nSeller: Erik Lindqvist\nBuyer: Annika Lindqvist\nShares: 50,000 shares of Common Stock of Fjord & Fern Coffee, Inc.\nCertificate to be surrendered: C-2 (300,000 shares), endorsed by the Seller\n\nRecords note (12/10/2026): original certificate C-2 received by courier, endorsed and signed by Erik Lindqvist. Stored in the firm safe." },
    { label: "Text message from Annika Lindqvist", content: "Annika Lindqvist · Mon 12/14 9:40 AM\nGreat news on Erik's shares! While you're in the ledger, can you put Priya in too, as 'pending'? Then it's all in one place. And email her the updated ledger so she can see her name on it 😊" }
  ],
  steps: [
    { t: "choice", q: "Annika asks you to add Priya to the ledger as 'pending' while you're in it. What do you do?",
      options: [
        { a: "Leave Priya off, tell Annika that Atty. Ashford has said nothing goes on the ledger for Priya until the authorized-share issue is resolved, and log the request for her", ok: true, fb: "Right. The ledger records shares that have actually been issued. 950,000 plus 75,000 would pass the 1,000,000 authorized, and Atty. Ashford is handling the fix. A 'pending' line would make the official record wrong." },
        { a: "Add Priya as C-4, marked 'pending', so it's all in one place", ok: false, fb: "A 'pending' entry is still an entry. It would show 1,025,000 shares against 1,000,000 authorized, against the attorney's express instruction." },
        { a: "Add Priya for the 50,000 shares that still fit under the authorized number", ok: false, fb: "Splitting the grant changes what the board voted. That's a legal decision, and the attorney said nothing for Priya until the amendment is done." },
        { a: "Tell Annika that Priya's grant is void", ok: false, fb: "That is a legal conclusion. The attorney is handling it with an amendment; you route the question to her." }
      ] },
    { t: "form", portal: LEDGER, host: "legaldesk.lsh-training.example/ledger/fjord-fern/transfer", form: "Record a transfer · Fjord & Fern Coffee, Inc.",
      q: "Record Erik's sale to Annika, from the stock purchase agreement and Atty. Ashford's email.",
      submit: "Save the transfer →",
      fields: [
        { sec: "1. From", label: "Transferor", kind: "select", options: ["Annika Lindqvist", "Erik Lindqvist", "Harbor Lane Ventures LLC"], answer: "Erik Lindqvist", why: "Erik is the seller." },
        { label: "Certificate surrendered", kind: "select", options: ["C-1", "C-2", "C-3"], answer: "C-2", why: "Erik's shares are on certificate C-2, the one he surrendered." },
        { sec: "2. To", label: "Transferee", re: "^annika\\s+lindqvist$", answer: "Annika Lindqvist", hint: "First and last name" },
        { label: "Shares transferred", re: NUM(50000), answer: "50,000", hint: "Number of shares", why: "The agreement covers 50,000 shares, not all of C-2." },
        { label: "Transfer date", re: D(11, 24, 2026), answer: "11/24/2026", hint: "MM/DD/YYYY", why: "Atty. Ashford: enter it as of the agreement date, November 24, 2026." },
        { label: "Supporting document", kind: "select", options: ["Board minutes of 11/20/2026", "Stock purchase agreement dated 11/24/2026", "Annika's email of 12/02/2026"], answer: "Stock purchase agreement dated 11/24/2026", why: "The transfer rests on the signed stock purchase agreement. The 11/20 minutes are about Priya's grant, and an email is not a transfer document." },
        { label: "Certificate C-2 after this entry", kind: "radio", options: ["Cancelled", "Active, with 250,000 shares"], answer: "Cancelled", why: "A surrendered certificate is cancelled in full and new certificates are issued. You don't rewrite the number on the old one." }
      ] },
    { t: "form", portal: LEDGER, host: "legaldesk.lsh-training.example/ledger/fjord-fern/certificates", form: "Issue new certificates · Fjord & Fern Coffee, Inc.",
      q: "Issue the new certificates and check the totals. Then save the entries for Atty. Ashford's sign-off.",
      after: "The draft entries wait for Atty. Ashford's sign-off.",
      fields: [
        { sec: "1. New certificates", label: "Certificate to Annika (50,000 shares)", kind: "select", options: ["C-2A", "C-3", "C-4", "C-5"], answer: "C-4", why: "Numbered in sequence after the last one used (C-3), Annika's first, per Atty. Ashford." },
        { label: "Certificate to Erik", kind: "select", options: ["C-2", "C-4", "C-5", "C-6"], answer: "C-5", why: "Erik's comes next in sequence, after Annika's C-4. C-2 is cancelled and is never reused." },
        { label: "Shares on Erik's new certificate", re: NUM(250000), answer: "250,000", hint: "Number of shares", why: "300,000 on C-2, less the 50,000 sold: 250,000." },
        { label: "Issue date of the new certificates", re: D(12, 14, 2026), answer: "12/14/2026", hint: "MM/DD/YYYY", why: "Atty. Ashford: date them today, December 14, 2026. The transfer itself is dated November 24." },
        { sec: "2. Reconciliation", label: "Total shares issued after these entries", kind: "select", options: ["900,000", "950,000", "1,000,000", "1,025,000"], answer: "950,000", why: "A transfer moves shares between holders; it doesn't issue new ones. The total stays 950,000, within the 1,000,000 authorized." },
        { label: "Entry status", kind: "radio", options: ["Final", "Draft: pending Atty. Ashford's sign-off"], answer: "Draft: pending Atty. Ashford's sign-off", why: "Final entries need the attorney's sign-off. Initial and date the audit trail and save as a draft." }
      ] },
    { t: "choice", q: "Annika also asked you to email Priya the updated ledger 'so she can see her name on it'. What do you do?",
      options: [
        { a: "Don't send it: the ledger is a confidential client record, it doesn't show Priya and isn't final. Tell Annika it's with Atty. Ashford for sign-off and log the request for her", ok: true, fb: "Right. Client records go only to the client, through the secure portal, and only once approved. Who sees the shareholder records, and what to tell Priya, is for Atty. Ashford and Annika to decide." },
        { a: "Email it to Priya: Annika is the CEO and asked", ok: false, fb: "The ledger is a confidential record of every shareholder's holdings, it isn't final, and it doesn't show Priya at all. Route it to the attorney." },
        { a: "Add Priya first so she sees her name, then send it", ok: false, fb: "Atty. Ashford said nothing goes on the ledger for Priya until the amendment is done." },
        { a: "Text Priya a screenshot of the draft", ok: false, fb: "Never by text, never to a third party, and never a draft the attorney hasn't signed off." }
      ] }
  ]
},
/* ---------------- F2: Statement of Information ---------------- */
{
  filing: true,
  title: "Prepare the Statement of Information",
  minutes: 12,
  brief: ["Prepare the corporation's Statement of Information (Form SI-550) for Atty. Ashford's review, and calendar it."],
  task: "It is Tuesday, December 15, 2026. Fjord & Fern's yearly Statement of Information is due, and its filing window is open. Atty. Ashford wants the Statement of Information (Form SI-550) prepared on the state business portal as a draft, from the 📁 Case file, and the deadline calendared. She reviews and submits it: you do not file it.",
  exhibits: [
    { label: "Email from Atty. Ashford (8:50 a.m.)", content: "From: Victoria Ashford\nTo: Legal Assistant\nDate: 12/15/2026 8:50 a.m.\nRe: F&F - Statement of Information\n\nPlease prepare this year's Statement of Information for Fjord & Fern as a draft for my review, with the current directors and officers. The bylaws fix the board at three, and all three seats are filled. Officers: Annika is CEO; Erik is Secretary and CFO. The agent stays as it is on the last statement. Annika has confirmed in writing that no officer or director has an unpaid wage judgment. Type of business: specialty coffee roasting and sales.\n\nList only the people who hold office today. Priya, Harbor Lane and the Cold Brew LLC people don't go on it.\n\nAlso put the deadline on the firm calendar." },
    { label: "Last Statement of Information on file", content: "STATE BUSINESS PORTAL - Statement of Information (training mock-up)\nEntity: FJORD & FERN COFFEE, INC.   Entity No.: 4712385\nType: California stock corporation   Incorporated: 03/08/2021   Status: Active\nFiled: 02/11/2026\nPrincipal executive office: 2216 Riverside Drive, Los Angeles, CA 90039\nAgent for service of process: Annika Lindqvist, 2216 Riverside Drive, Los Angeles, CA 90039\nDirectors: Annika Lindqvist; Erik Lindqvist; Dana Whitcombe\nCEO: Annika Lindqvist   Secretary: Erik Lindqvist   CFO: Erik Lindqvist" },
    { label: "Text message from Annika Lindqvist", content: "Annika Lindqvist · Tue 12/15 10:20 AM\nFor the state form: can you put Priya down as CFO? She's taking over the finance side from Erik in January, so we might as well do it now and save a filing." }
  ],
  steps: [
    { t: "form", portal: STATE_PORTAL, host: "business-portal.state.example/file/si-550/1", form: "Statement of Information · Stock Corporation (Form SI-550) · Page 1 of 2",
      q: "Page 1: the corporation, its office and its officers. Fill it in from the last statement and Atty. Ashford's email.",
      submit: "Save page 1 →",
      fields: [
        { sec: "1. The corporation", label: "Entity number", re: "^4712385$", answer: "4712385", hint: "7 digits", why: "From the last statement on file: the number the state gave the corporation." },
        Object.assign({ label: "Principal executive office" }, OFFICE, { why: "The office on the last statement on file. It must be a street address, not a P.O. box." }),
        { label: "Type of business", re: "coffee", answer: "Specialty coffee roasting and sales", hint: "A short description", why: "Atty. Ashford's email gives the type of business." },
        { sec: "2. Officers", label: "Chief executive officer", kind: "select", options: ["Annika Lindqvist", "Erik Lindqvist", "Dana Whitcombe", "Priya Raman"], answer: "Annika Lindqvist" },
        { label: "Secretary", kind: "select", options: ["Annika Lindqvist", "Erik Lindqvist", "Dana Whitcombe", "Priya Raman"], answer: "Erik Lindqvist" },
        { label: "Chief financial officer", kind: "select", options: ["Annika Lindqvist", "Erik Lindqvist", "Dana Whitcombe", "Priya Raman"], answer: "Erik Lindqvist", why: "Erik is CFO today. The statement lists the officers who hold office now, not planned changes." }
      ] },
    { t: "choice", q: "Before page 2: Annika asks you to list Priya as CFO now, since she takes over in January. What do you do?",
      options: [
        { a: "Keep Erik as CFO on the draft, tell Annika you'll pass her request to Atty. Ashford, and send it on with a note that an updated statement can be filed once the change actually happens", ok: true, fb: "Right. The statement reports who holds office today, and Atty. Ashford said to list only them. Whether and when to file an update after an officer change is hers to advise on." },
        { a: "List Priya as CFO: the CEO asked and it saves a filing", ok: false, fb: "Priya isn't CFO yet. A statement filed with the state that names her now would be inaccurate." },
        { a: "List both Erik and Priya as CFO", ok: false, fb: "There is one CFO, and today it is Erik." },
        { a: "Tell Annika officer changes never need to be reported", ok: false, fb: "That's legal advice, and wrong: the state expects an updated statement when the information changes. Route it to Atty. Ashford." }
      ] },
    { t: "form", portal: STATE_PORTAL, host: "business-portal.state.example/file/si-550/2", form: "Statement of Information · Form SI-550 · Page 2 of 2",
      q: "Page 2: the directors, the agent, the wage-judgment question and the fee. Then save the draft for Atty. Ashford.",
      submit: "Save the draft",
      fields: [
        { sec: "3. Directors", label: "Incumbent directors", kind: "checks", options: ["Annika Lindqvist", "Erik Lindqvist", "Dana Whitcombe", "Priya Raman"], answer: ["Annika Lindqvist", "Erik Lindqvist", "Dana Whitcombe"], why: "The board is Annika, Erik and outside director Dana Whitcombe. Priya is the head roaster, not a director." },
        { label: "Number of vacancies on the board", kind: "select", options: ["0", "1", "2"], answer: "0", why: "Atty. Ashford: the bylaws fix the board at three, and all three seats are filled." },
        { sec: "4. Agent for service of process", label: "Agent's name", re: "^annika\\s+lindqvist$", answer: "Annika Lindqvist", why: "The agent stays as it is on the last statement: Annika, at the office." },
        { sec: "5. Labor Code judgments", label: "Any officer or director with an unpaid wage or Labor Code judgment?", kind: "radio", options: ["Yes", "No"], answer: "No", why: "Annika confirmed in writing that none does (Atty. Ashford's email)." },
        { sec: "6. Fee", label: "Filing fee", kind: "select", options: ["$20", "$25", "$70", "$100"], answer: "$25", why: "A stock corporation's Statement of Information costs $25. $20 is an LLC's (Day 1); $100 is the incorporation fee." }
      ] },
    { t: "form", portal: "Firm calendar · Fjord & Fern Coffee, Inc.", host: "legaldesk.lsh-training.example/calendar/new", form: "New compliance deadline",
      q: "Calendar this year's statement. Fjord & Fern was incorporated on March 8, 2021.",
      submit: "Save to the calendar",
      fields: [
        { label: "This year's statement must be filed by", re: D(3, 31, 2027), answer: "03/31/2027", hint: "MM/DD/YYYY", why: "A corporation files in the six-month window that ends with the month it was incorporated: for March, October 1 to March 31. This year's window closes on March 31, 2027." },
        { label: "The window opens each year on", kind: "select", options: ["January 1", "March 8", "October 1", "December 1"], answer: "October 1", why: "Incorporated in March: the window runs from October 1 to March 31." },
        { label: "After that, file it", kind: "select", options: ["Every year", "Every two years", "Only when something changes"], answer: "Every year", why: "A corporation files its Statement of Information every year. Every two years is the LLC rule from Day 1." }
      ] }
  ]
},
/* ---------------- F3: NORTHFERN trademark ---------------- */
{
  filing: true,
  title: "Prepare the NORTHFERN Trademark Application",
  minutes: 12,
  brief: ["Prepare the federal trademark application for NORTHFERN, intent to use, Classes 30 and 43, for Atty. Ashford to review, sign and file."],
  task: "It is Wednesday, December 16, 2026. Atty. Ashford has reviewed the clearance search and wants the NORTHFERN application drafted in the federal trademark filing system. Prepare it from the 📁 Case file and save it as a draft. Atty. Ashford signs the declaration and files it: you do not.",
  exhibits: [
    { label: "Email from Atty. Ashford (9:20 a.m.)", content: "From: Victoria Ashford\nTo: Legal Assistant\nDate: 12/16/2026 9:20 a.m.\nRe: NORTHFERN - application draft\n\nI've reviewed the clearance search; we're going ahead. Please draft the application:\n- Applicant: the corporation, Fjord & Fern Coffee, Inc., a California corporation, at its office, 2216 Riverside Drive, Los Angeles, CA 90039. Not the Cold Brew LLC: I'll deal with a license separately.\n- Mark: NORTHFERN, the word alone, in standard characters. No logo yet.\n- Two classes, as planned: Class 30 (bottled coffee beverages) and Class 43 (cafe services). Nothing has been sold under the name, so no specimens.\n- Pick the identifications from the ID Manual. I don't want surcharges.\n\nSave it as a draft and send me the fee total. I'll sign the declaration and file." },
    { label: "Email from Annika Lindqvist", content: "From: Annika Lindqvist\nTo: Legal Assistant\nDate: 12/16/2026 10:05 a.m.\nRe: NORTHFERN\n\nTwo things! The bottle printer needs the label art by Friday, so can I put the (R) after NORTHFERN now that we're filing? And Marco wants to do a NORTHFERN energy drink next year. Can you add the energy drink class while you're at it? Thanks!" },
    { label: "USPTO filing notes (firm checklist)", content: "Filing basis: 1(a) use in commerce / 1(b) intent to use\nBase application fee (filed on or after 01/18/2025): $350 per class\nSurcharges per class: insufficient information $100; free-form text ID $200; each extra 1,000 characters $200\n1(b) after allowance: Statement of Use $150 per class, or a six-month extension $125 per class\nPost-registration: Section 8 between years 5 and 6; Section 9 renewal every 10 years; Section 15 optional" }
  ],
  steps: [
    { t: "form", portal: "Federal Trademark Filing System · training mock-up", host: "trademarks.federal.example/apply/base/1", form: "Trademark/Service Mark Application · Base application · Applicant and mark",
      q: "Fill in the applicant and the mark, from Atty. Ashford's email.",
      submit: "Save and continue →",
      fields: [
        Object.assign({ sec: "1. Applicant", label: "Owner of the mark" }, CORP, { hint: "Legal name", why: "Atty. Ashford: the applicant is the corporation, by its exact legal name, not the Cold Brew LLC or Annika." }),
        { label: "Entity type", kind: "select", options: ["Individual", "Corporation", "Limited liability company", "Partnership"], answer: "Corporation" },
        { label: "State of incorporation", kind: "select", options: ["California", "Delaware", "Jalisco, Mexico"], answer: "California", why: "Fjord & Fern Coffee, Inc. is a California corporation. The Mexican subsidiary is a different entity." },
        Object.assign({ label: "Domicile address (street)" }, OFFICE, { why: "The applicant's office address, a street address (not a P.O. box)." }),
        { sec: "2. The mark", label: "Mark", re: "^northfern$", answer: "NORTHFERN", hint: "The word", why: "One word: NORTHFERN." },
        { label: "Mark format", kind: "radio", options: ["Standard characters", "Special form (stylized or design)"], answer: "Standard characters", why: "The word alone, no logo: standard characters, per Atty. Ashford." }
      ] },
    { t: "form", portal: "Federal Trademark Filing System · training mock-up", host: "trademarks.federal.example/apply/base/2", form: "Base application · Goods and services, basis and fee",
      q: "Choose the classes, the filing basis and the identifications, and work out the fee. Then save the draft for Atty. Ashford.",
      submit: "Save the draft",
      fields: [
        { sec: "3. Goods and services", label: "Classes", kind: "checks", options: ["Class 30", "Class 32", "Class 35", "Class 43"], answer: ["Class 30", "Class 43"], why: "Atty. Ashford: Class 30 (bottled coffee beverages) and Class 43 (cafe services). Nothing else is on the instructions." },
        { label: "Identification", kind: "radio", options: ["Select entries from the ID Manual", "Type a free-form description"], answer: "Select entries from the ID Manual", why: "Entries from the ID Manual avoid the $200 per class free-form surcharge, as Atty. Ashford asked." },
        { sec: "4. Filing basis", label: "Basis, both classes", kind: "select", options: ["Section 1(a): use in commerce", "Section 1(b): intent to use", "Section 44(e): foreign registration"], answer: "Section 1(b): intent to use", why: "Nothing has been sold under NORTHFERN yet (launch planned for April 2027), so the basis is intent to use." },
        { label: "Specimens", kind: "radio", options: ["Upload label photos now", "None now: they come with the Statement of Use"], answer: "None now: they come with the Statement of Use", why: "An intent-to-use application has no specimen at filing. Proof of use is filed later, with the Statement of Use." },
        { sec: "5. Fee", label: "Total filing fee", kind: "select", options: ["$350", "$700", "$900", "$1,100"], answer: "$700", why: "$350 per class for two classes, with no surcharges: $700. $1,100 would include the $200 free-form surcharge for each class." }
      ] },
    { t: "choice", q: "Annika asks whether she can print the (R) on the labels now, and to add an energy-drink class. What do you do?",
      options: [
        { a: "Leave the draft as Atty. Ashford instructed, tell Annika she will answer both questions, and send them to her right away, noting the printer's Friday deadline", ok: true, fb: "Right. When a mark may carry the registration symbol, and whether to claim another class, are legal calls. The (R) question is Atty. Ashford's to answer; you log both and flag the deadline." },
        { a: "Add Class 32 to the draft and tell Annika the (R) is fine once it's filed", ok: false, fb: "Both are legal calls for the attorney. Changing the classes changes the fee and the claim, and the advice about the (R) is not yours to give." },
        { a: "Tell Annika she can't use the (R) until the mark is registered, and leave the class out", ok: false, fb: "Even if that's the usual rule, it's legal advice. The (R) question is Atty. Ashford's to answer." },
        { a: "Ignore the email until the application is filed", ok: false, fb: "The printer's deadline is Friday. Route the questions to the attorney now." }
      ] },
    { t: "order", q: "For the compliance calendar: put the life of an intent-to-use application in order, after Atty. Ashford files it.",
      items: [
        "An examining attorney reviews the application",
        "The mark is published in the Official Gazette, opening the 30-day opposition period",
        "A Notice of Allowance issues",
        "Within six months, file the Statement of Use with specimens ($150 per class) or request a six-month extension ($125 per class)",
        "The mark registers; calendar the Section 8 declaration between years 5 and 6"
      ] }
  ]
},
/* ---------------- F4: Apostilles for Mexico ---------------- */
{
  filing: true,
  title: "Request the Apostilles for Mexico",
  minutes: 10,
  brief: ["Prepare the in-person apostille request for the power of attorney and the Secretary's certificate going to Mexico."],
  task: "It is Thursday, December 10, 2026. Atty. Ashford approved the final Mexico documents, and Annika and Erik signed them before a California notary yesterday, before Erik left. Banorte needs the apostilled originals in Guadalajara by Friday, December 18. Prepare the apostille request cover sheet for the counter visit Atty. Ashford has planned, from the 📁 Case file.",
  exhibits: [
    { label: "Email from Atty. Ashford (8:30 a.m.)", content: "From: Victoria Ashford\nTo: Legal Assistant\nDate: 12/10/2026 8:30 a.m.\nRe: Mexico - apostilles\n\nBoth documents were signed and notarized yesterday:\n(1) the power of attorney from Annika to Lic. Sofia Herrera, and\n(2) Erik's Secretary's certificate attaching the Banorte resolution.\nThe same notary, Grace Okafor, notarized both, with English acknowledgments. The originals are in the firm safe.\n\nWith the December 18 deadline, don't mail them: a runner takes them to the Secretary of State's Los Angeles office tomorrow morning. Please prepare the cover sheet and the fee, and the courier to Guadalajara as soon as they're back." },
    { label: "Email from Annika Lindqvist", content: "From: Annika Lindqvist\nTo: Legal Assistant\nDate: 12/10/2026 9:15 a.m.\nRe: apostilles\n\nCould you get the apostilles on photocopies instead, so we keep the signed originals here? Also, once they're apostilled, that means Banorte has to accept the power of attorney, right?" },
    { label: "Notary journal note", content: "Notarial acts, 12/09/2026 (training mock-up)\nNotary public: Grace Okafor, Los Angeles County, California (commission current)\n1) Power of attorney - signer Annika Lindqvist - acknowledgment (English) - ID: California driver license\n2) Secretary's certificate - signer Erik Lindqvist - acknowledgment (English) - ID: U.S. passport" }
  ],
  steps: [
    { t: "choice", q: "Annika asks you to get the apostilles on photocopies so she can keep the signed originals. What's right?",
      options: [
        { a: "Explain that the Secretary of State apostilles only the original notarized documents (a photocopy isn't accepted) and that Banorte needs the originals; if she wants copies for her records, scan them before they go, and tell Atty. Ashford", ok: true, fb: "Right. The document must be an original notarized or certified document; a photocopy is not acceptable. Keeping a scan for the file is good practice." },
        { a: "Have the notary certify photocopies and apostille those", ok: false, fb: "That isn't what Banorte asked for, and it changes the plan the attorney approved. The originals go." },
        { a: "Send the photocopies: the apostille is what matters, not the paper", ok: false, fb: "The apostille authenticates the notary's signature on the original. A photocopy is not accepted." },
        { a: "Tell her to get them notarized again later and keep these", ok: false, fb: "That restarts the process and misses the December 18 deadline." }
      ] },
    { t: "form", portal: "State Apostille Office · Request cover sheet (training mock-up)", host: "apostille.state.example/cover-sheet/los-angeles", form: "Apostille Request Cover Sheet · In person · Los Angeles office",
      q: "Prepare the cover sheet and the fee for tomorrow's counter visit.",
      fields: [
        { sec: "1. The request", label: "Country where the documents will be used", re: "^(m[eé]xico|united mexican states)$", answer: "Mexico", why: "Banorte and Mexican counsel are in Guadalajara. Mexico is a Hague Apostille Convention country, so the apostille route applies." },
        { label: "Number of apostilles", re: "^(2|two)$", answer: "2", hint: "A number", why: "One apostille for each document: the power of attorney and the Secretary's certificate." },
        { label: "Before you go, confirm", kind: "checks", options: ["Each document is the signed original", "Each notarial certificate is in English", "The Mexican consulate has legalized each document", "A photocopy of each is attached for the apostille"], answer: ["Each document is the signed original", "Each notarial certificate is in English"], why: "The office apostilles original notarized documents whose notarization is in English. Consular legalization is only for countries outside the Convention, and photocopies aren't accepted." },
        { sec: "2. Fee", label: "Total fee", kind: "select", options: ["$20", "$40", "$46", "$52"], answer: "$46", why: "$20 per apostille ($40 for two), plus the $6 in-person special handling fee for each different official's signature. One notary signed both: one $6. Total $46." },
        { label: "Payment at the Los Angeles counter", kind: "select", options: ["Cash", "Check payable to Secretary of State", "Wire transfer"], answer: "Check payable to Secretary of State", why: "The Los Angeles office takes a credit card (Visa or Mastercard), check or money order, but not cash." }
      ] },
    { t: "choice", q: "Annika also asked whether the apostille means Banorte has to accept the power of attorney. How do you answer?",
      options: [
        { a: "Tell her you can't advise on that, log the question and send it to Atty. Ashford, who can check with Lic. Herrera; you can say only that you're on track to get the apostilles and courier the originals by the 18th", ok: true, fb: "Right. An apostille certifies the notary's signature and seal, not what the document says or that the bank will act on it. What Banorte accepts is a legal question for the attorney and Mexican counsel." },
        { a: "Yes: an apostilled document must be accepted in every Hague country", ok: false, fb: "That is legal advice, and it overstates what an apostille does: it authenticates the signature and seal, not the contents." },
        { a: "No: Banorte can reject anything it likes", ok: false, fb: "Also legal advice. Route it to Atty. Ashford." },
        { a: "Email Lic. Herrera yourself and ask her to confirm to Annika", ok: false, fb: "How the firm works with Mexican counsel is Atty. Ashford's call. Log it and send it to her." }
      ] }
  ]
}
);
})();
