/* ============================================================
   🗂 The Filing Desk: Day 1's hands-on filings, on the Ember & Tide file (The Thornquist File).

   The Practice Lab's activities ask what to do; here the trainee does it, on mock filing portals, field by field,
   from the 📁 Case file, the way a legal assistant prepares a filing for the attorney to review and sign:
     F1  Articles of Organization (Form LLC-1)        the state business portal
     F2  Statement of Information (Form LLC-12)       the state business portal, and the compliance calendar
     F3  Fictitious Business Name Statement           the county clerk's filing portal
     F4  Seller's permit and city business tax        the state tax agency's and the city finance office's portals

   Each is a scenario of bl1-sim (js/bl-practice.js) marked "filing": js/bl-lab.js lists them under the day's
   activities as the 🗂 Filing Desk, graded and saved like an activity but not part of the lab's score. Their "form"
   steps are drawn by js/cs-practice.js (each field a point) on the Legal Desk (js/bl-desk.js).

   The portals are training mock-ups (no real agency's site, name or branding); nothing typed is sent anywhere.
   Fees and rules as published by the California Secretary of State, the Los Angeles County Clerk, CDTFA and the
   City of Los Angeles Office of Finance (checked December 2026). Where an agency's own pages disagree (when FBN
   publication must start), the trainee calendars the earlier date and flags it, as a careful assistant would.
   All clients, firms and cases are fictional.
   ============================================================ */
(function(){
const lab = (window.CS_PRACTICE || {})["bl1-sim"];
if(!lab || lab.scenarios.some((s) => s.filing)) return;

const ADDR = "2740 Fletcher Drive";
const LLC = { re: "^ember\\s*&\\s*tide\\s+studio,\\s+(llc\\.?|l\\.\\s?l\\.\\s?c\\.?)$", answer: "Ember & Tide Studio, LLC" };
const STREET = { re: "^2740\\s+fletcher\\s+(dr|dr\\.|drive)\\b", answer: ADDR, hint: "Street address" };
const STATE_PORTAL = "State Business Portal · training mock-up";

lab.scenarios.push(
/* ---------------- F1: Articles of Organization ---------------- */
{
  filing: true,
  title: "Prepare the Articles of Organization",
  minutes: 12,
  brief: ["Prepare Form LLC-1 for Ember & Tide Studio, LLC on the state business portal, for Atty. Ashford to review and sign."],
  task: "It is Monday, December 7, 2026, 2:30 p.m. The first-choice name is taken, and Atty. Ashford has approved the backup name. Prepare the Articles of Organization (Form LLC-1) on the state business portal as a draft, from the 📁 Case file. Atty. Ashford reviews it, signs as organizer and submits it: you do not file it.",
  exhibits: [
    { label: "Email from Atty. Ashford (2:10 p.m.)", content: "From: Victoria Ashford\nTo: Legal Assistant\nDate: 12/07/2026 2:10 p.m.\nRe: Thornquist - Articles of Organization\n\nThanks for the name search. 'Ember & Tide Candle Company LLC' is active, so we will use the backup: Ember & Tide Studio, LLC. Please spell it exactly that way.\n\nPrepare the LLC-1 on the portal and save it as a draft for me. It is a California LLC managed by all of its members (Maren and Julien). The designated office is the new studio. The founders' answers on the agent are in their texts.\n\nI will review the draft, sign as organizer and submit it with the fee. Nothing goes in until I have signed off." },
    { label: "Text messages from Maren Thornquist", content: "Maren Thornquist · Mon 12/07 1:48 PM\nHi! Answers to your questions:\n1) The studio is 2740 Fletcher Drive, Los Angeles, CA 90039. The lease is ours as of the 18th and the landlord says we can use the address now. Mail can go there too.\n2) Agent: Julien offered since he does the paperwork, but he's in Vancouver most of the year. I'm at the studio every day, so I'm happy to be the agent. Whatever works!\n3) Julien and I both run it. No outside manager." },
    { label: "Name search result (12/07/2026)", content: "STATE BUSINESS PORTAL - Business Search (training mock-up)\nSearch term: EMBER & TIDE\nResult 1: EMBER & TIDE CANDLE COMPANY LLC   Status: Active   Formed: 03/14/2025\nResult 2: EMBERTIDE MARINE SUPPLY, INC.   Status: Dissolved   Formed: 2011\n\nSearch term: EMBER & TIDE STUDIO\nNo records found." }
  ],
  steps: [
    { t: "form", portal: STATE_PORTAL, host: "business-portal.state.example/file/llc-1/1", form: "Articles of Organization · Limited Liability Company (Form LLC-1) · Page 1 of 2",
      q: "Page 1: the LLC's name and its designated office. Fill it in from the 📁 Case file.",
      submit: "Save page 1 →",
      fields: [
        Object.assign({ sec: "1. Limited liability company name", label: "LLC name (with its ending)" }, LLC, { hint: "Name, as approved", why: "Use the backup name Atty. Ashford approved, spelled exactly as in her email, with an LLC ending (LLC or L.L.C.). The first choice belongs to an active company." }),
        Object.assign({ sec: "2. Initial street address of the designated office in California", label: "Street address" }, STREET, { why: "The designated office is the new studio (Maren's text and the attorney's email). It must be a street address in California, not a P.O. box." }),
        { label: "City", re: "^los angeles(,?\\s*(ca|california))?$", answer: "Los Angeles", why: "Fletcher Drive in Atwater Village is in the City of Los Angeles." },
        { label: "ZIP code", re: "^90039(\\s*-\\s*\\d{4})?$", answer: "90039" },
        { sec: "3. Mailing address of the LLC", label: "Mailing address", kind: "radio", options: ["Same as the street address", "A different mailing address"], answer: "Same as the street address", why: "Maren says mail can go to the studio." }
      ] },
    { t: "choice", q: "Before page 2: Julien has offered to be the agent for service of process because he 'does the paperwork'. Who goes on the draft as the agent?",
      options: [
        { a: "Maren Thornquist, at the studio address, as she offered", ok: true, fb: "An individual agent needs a California street address where papers can be served. Maren is at the studio every day; Julien lives in Vancouver. The founders' choice is noted for Atty. Ashford's review." },
        { a: "Julien Beaulieu, since he handles the paperwork", ok: false, fb: "Julien lives in Vancouver. An individual agent must have a California street address where legal papers can be delivered to them." },
        { a: "Ashford Business Law Group, so the firm receives any lawsuit", ok: false, fb: "Nobody asked the firm to act as agent, and you can't volunteer the firm. Maren offered and qualifies." },
        { a: "Leave it blank: the state assigns an agent", ok: false, fb: "The agent is required on the articles; the state does not assign one." }
      ] },
    { t: "form", portal: STATE_PORTAL, host: "business-portal.state.example/file/llc-1/2", form: "Articles of Organization · Form LLC-1 · Page 2 of 2",
      q: "Page 2: the agent for service of process, management and the fee. Then save the draft for Atty. Ashford.",
      after: "The draft waits for Atty. Ashford to review, sign and submit.",
      fields: [
        { sec: "4. Agent for service of process", label: "The agent is", kind: "radio", options: ["An individual", "A registered corporate agent"], answer: "An individual", why: "Maren, a person, is the agent." },
        { label: "Agent's name", re: "^maren\\s+thornquist$", answer: "Maren Thornquist", hint: "First and last name" },
        Object.assign({ label: "Agent's street address in California" }, STREET, { why: "Where papers can be served on her: the studio. An agent's address can't be a P.O. box." }),
        { sec: "5. Management", label: "The LLC will be managed by", kind: "radio", options: ["One manager", "More than one manager", "All LLC member(s)"], answer: "All LLC member(s)", why: "Atty. Ashford's email: managed by all of its members. Maren's text agrees: no outside manager." },
        { sec: "6. Fee", label: "Filing fee", kind: "select", options: ["$10", "$20", "$70", "$800"], answer: "$70", why: "Articles of Organization cost $70. $10 is a name reservation, $20 the Statement of Information; $800 is the yearly franchise tax, not a filing fee." }
      ] },
    { t: "choice", q: "The draft is saved. Julien texts: 'Great, can you just hit submit so we're official today? Victoria's in a meeting.' What do you do?",
      options: [
        { a: "Tell Julien the draft is ready for Atty. Ashford, who signs and submits it, and send her the draft with a note that the founders hope to file today", ok: true, fb: "Right: the attorney signs as organizer and decides when it is filed. You keep things moving by flagging the founders' timing." },
        { a: "Submit it: the founders are the clients and they asked", ok: false, fb: "Atty. Ashford said nothing goes in until she signs off. A filing is a legal act on the clients' behalf; it is hers to authorize." },
        { a: "Submit it and tell Atty. Ashford afterwards", ok: false, fb: "That files a legal document without the attorney's review, against her instruction." },
        { a: "Tell Julien filing today doesn't matter legally", ok: false, fb: "That is legal advice. Route timing questions to Atty. Ashford." }
      ] }
  ]
},
/* ---------------- F2: Statement of Information ---------------- */
{
  filing: true,
  title: "Prepare the Statement of Information",
  minutes: 10,
  brief: ["Prepare the LLC's initial Statement of Information (Form LLC-12) and calendar it."],
  task: "It is Monday, December 14, 2026. The state approved the Articles of Organization on December 10. Atty. Ashford wants the initial Statement of Information (Form LLC-12) prepared now, well before it is due, and calendared. Prepare the draft from the 📁 Case file.",
  exhibits: [
    { label: "Filing notice: Articles of Organization", content: "STATE BUSINESS PORTAL - Filing notice (training mock-up)\nFiling: Articles of Organization (Form LLC-1)\nEntity name: EMBER & TIDE STUDIO, LLC\nEntity No.: 202619340512\nFiled: 12/10/2026   Status: Active\nManagement: all LLC members\nPrincipal address: 2740 Fletcher Drive, Los Angeles, CA 90039\nAgent for service of process: Maren Thornquist, 2740 Fletcher Drive, Los Angeles, CA 90039\n\nReminder: An initial Statement of Information (Form LLC-12) must be filed within 90 days of registration, and every two years after that." },
    { label: "Email from Atty. Ashford (9:15 a.m.)", content: "From: Victoria Ashford\nTo: Legal Assistant\nDate: 12/14/2026 9:15 a.m.\nRe: Ember & Tide Studio, LLC - Statement of Information\n\nPlease prepare the initial Statement of Information for my review. The LLC is managed by its two members, Maren and Julien; list them both. Maren's business address is the studio. Julien's is 1980 West 4th Avenue, Vancouver, BC V6K 1N8, Canada. They have not named a chief executive officer. Type of business: candle and home fragrance manufacturing and sales.\n\nAlso put the filing deadline on the firm calendar, and the next one after it.\n\nThe CPA, Priya Natarajan, is not a member or manager, so she does not go on the form." },
    { label: "Text message from Julien Beaulieu", content: "Julien Beaulieu · Mon 12/14 10:02 AM\nQuick one: the state form will be public, right? Can you put the studio as my address instead of my Vancouver place? I'd rather not have my home address online." }
  ],
  steps: [
    { t: "form", portal: STATE_PORTAL, host: "business-portal.state.example/file/llc-12", form: "Statement of Information · Limited Liability Company (Form LLC-12)",
      q: "Fill in the Statement of Information from the filing notice and Atty. Ashford's email.",
      fields: [
        { sec: "1. The LLC", label: "Entity number", re: "^202619340512$", answer: "202619340512", hint: "12 digits", why: "From the filing notice: the number the state gave the LLC." },
        Object.assign({ label: "Principal office address" }, STREET, { why: "The studio, as on the articles." }),
        { label: "Type of business", re: "candle", answer: "Candle and home fragrance manufacturing and sales", hint: "A short description", why: "Atty. Ashford's email gives the type of business." },
        { sec: "2. Managers or members", label: "Who is listed", kind: "checks", options: ["Maren Thornquist", "Julien Beaulieu", "Priya Natarajan (CPA)", "Victoria Ashford (attorney)"], answer: ["Maren Thornquist", "Julien Beaulieu"], why: "A member-managed LLC lists its members: Maren and Julien. The CPA and the attorney are neither." },
        { label: "Chief executive officer", kind: "radio", options: ["Maren Thornquist", "Julien Beaulieu", "None named"], answer: "None named", why: "Atty. Ashford's email: they have not named one. Don't make one up." },
        { sec: "3. Fee", label: "Filing fee", kind: "select", options: ["$10", "$20", "$70", "$800"], answer: "$20", why: "The Statement of Information costs $20 ($70 is the Articles of Organization)." }
      ] },
    { t: "form", portal: "Firm calendar · Ember & Tide Studio, LLC", host: "legaldesk.lsh-training.example/calendar/new", form: "New compliance deadline",
      q: "Calendar the initial Statement of Information and the one after it. The articles were filed on December 10, 2026.",
      submit: "Save to the calendar",
      fields: [
        { label: "Initial Statement of Information due by", re: "^(0?3/10/2027|march 10,? 2027|2027\\s*-\\s*0?3\\s*-\\s*10)$", answer: "03/10/2027", hint: "MM/DD/YYYY", why: "Within 90 days of registration: December 10, 2026 plus 90 days is March 10, 2027 (21 days left in December, 31 in January, 28 in February, 10 in March)." },
        { label: "After that, file it", kind: "select", options: ["Every year", "Every two years", "Only when something changes"], answer: "Every two years", why: "An LLC files a Statement of Information every two years after the initial one (and files an updated one if its information changes)." },
        { label: "Reminder", kind: "select", options: ["On the due date", "30 days before the due date"], answer: "30 days before the due date", why: "A reminder on the due date leaves no time to prepare, review and file." }
      ] },
    { t: "choice", q: "Julien asks you to list the studio as his address so his home address isn't public. What do you do?",
      options: [
        { a: "Tell Julien you'll ask Atty. Ashford, and send her his request before the draft is final", ok: true, fb: "Which address a member may list is a legal question for the attorney. You don't change the form on the client's say-so or answer it yourself." },
        { a: "Use the studio address for Julien: it's his business address", ok: false, fb: "That may or may not be fine, but it's Atty. Ashford's call, not yours, and she gave you his Vancouver address." },
        { a: "Tell Julien the law requires his home address", ok: false, fb: "That is legal advice, and it may be wrong. Route it to Atty. Ashford." },
        { a: "Leave Julien off the form", ok: false, fb: "A member-managed LLC lists its members. Leaving one off makes the filing wrong." }
      ] }
  ]
},
/* ---------------- F3: Fictitious Business Name ---------------- */
{
  filing: true,
  title: "Prepare the Fictitious Business Name Statement",
  minutes: 12,
  brief: ["Prepare the county Fictitious Business Name Statement for the LLC, doing business as 'Ember & Tide'."],
  task: "It is Tuesday, December 15, 2026. The founders will keep selling as 'Ember & Tide' (the labels, the online shop and the market stall), not as 'Ember & Tide Studio, LLC'. Atty. Ashford wants the Los Angeles County Fictitious Business Name Statement prepared for her review, and the steps after it planned.",
  exhibits: [
    { label: "Email from Atty. Ashford (8:40 a.m.)", content: "From: Victoria Ashford\nTo: Legal Assistant\nDate: 12/15/2026 8:40 a.m.\nRe: Ember & Tide - fictitious business name\n\nThe LLC will trade as 'Ember & Tide', which is not its legal name, so it needs its own Fictitious Business Name Statement in Los Angeles County. The registrant is the LLC (a California LLC). Maren will sign as a member.\n\nOne name, one registrant. Prepare the statement and the fee, and list what must go with it. Then plan the steps after filing.\n\nSeparately: Maren has her own 2024 statement for 'Ember & Tide' as a sole proprietor (see the county record). Flag it for me; don't do anything with it yet." },
    { label: "County record: 2024 FBN statement", content: "LOS ANGELES COUNTY CLERK - Fictitious Business Name record (training mock-up)\nFBN No.: 2024-118842\nName: EMBER & TIDE\nRegistrant: Maren Thornquist, an individual\nBusiness address: 3170 Glendale Boulevard, Los Angeles, CA 90039 (former studio)\nFiled: 05/06/2024   Expires: 05/06/2029" },
    { label: "Text message from Maren Thornquist", content: "Maren Thornquist · Tue 12/15 8:12 AM\nWe'll keep 'Ember & Tide' on everything: labels, the shop, the market banner. Nobody calls us 'Studio LLC' lol. Can the new company just use my old DBA?" }
  ],
  steps: [
    { t: "choice", q: "Maren asks whether the LLC can just use her 2024 fictitious business name statement. What is right?",
      options: [
        { a: "No: her statement registers Maren as a sole proprietor. The LLC is a different owner and files its own statement; her 2024 statement goes to Atty. Ashford as a flag", ok: true, fb: "A fictitious business name statement belongs to its registrant. The LLC files its own; what to do about Maren's (it is what a Statement of Abandonment is for) is Atty. Ashford's call." },
        { a: "Yes: the name is the same and it doesn't expire until 2029", ok: false, fb: "The name is the same but the registrant isn't: Maren's statement covers her, not the LLC." },
        { a: "The LLC doesn't need one, because it is registered with the state", ok: false, fb: "The state registration covers the LLC's legal name, 'Ember & Tide Studio, LLC'. Trading as 'Ember & Tide' is a different name, so it needs a statement." },
        { a: "Tell Maren to amend hers to add the LLC", ok: false, fb: "That isn't the attorney's instruction, and it would be advice. The LLC files a new statement." }
      ] },
    { t: "form", portal: "County Clerk · Fictitious Business Name filing (training mock-up)", host: "countyclerk.county.example/fbn/new", form: "Fictitious Business Name Statement · New filing",
      q: "Fill in the statement for the LLC, from Atty. Ashford's email and the 📁 Case file.",
      fields: [
        { sec: "1. The name", label: "Fictitious business name", re: "^ember\\s*&\\s*tide$", answer: "Ember & Tide", hint: "The name you'll trade under", why: "The name the LLC trades under, without 'Studio, LLC'." },
        Object.assign({ sec: "2. Principal place of business", label: "Street address" }, STREET, { why: "The LLC's place of business is the new studio, not Maren's former studio on the 2024 record." }),
        { label: "County", kind: "select", options: ["Los Angeles", "Orange", "Sacramento"], answer: "Los Angeles", why: "The statement is filed in the county of the principal place of business." },
        Object.assign({ sec: "3. Registrant", label: "Registrant's name" }, LLC, { hint: "Who is doing business under the name", why: "The registrant is the LLC, by its exact legal name. Maren is the registrant only on her own 2024 statement." }),
        { label: "The business is conducted by", kind: "select", options: ["An individual", "A general partnership", "A corporation", "A limited liability company"], answer: "A limited liability company" },
        { label: "State of organization", kind: "select", options: ["California", "Delaware", "British Columbia"], answer: "California", why: "Ember & Tide Studio, LLC is a California LLC." },
        { sec: "4. Signature", label: "Signed by (name and title)", re: "^maren\\s+thornquist\\s*(,|-|/|\\()?\\s*(llc\\s+)?(managing\\s+)?member\\)?(\\s*(,|of)\\s*ember.*)?$", answer: "Maren Thornquist, Member", hint: "Name, Title", why: "For an LLC, a manager or officer signs, with their title. Here the LLC is run by its members, and Maren signs as a member, per Atty. Ashford." }
      ] },
    { t: "form", portal: "County Clerk · Fictitious Business Name filing (training mock-up)", host: "countyclerk.county.example/fbn/new/fee", form: "Fee and documents",
      q: "One name, one registrant. Choose the fee and what goes with the statement.",
      fields: [
        { label: "Filing fee", kind: "select", options: ["$5", "$26", "$31", "$70"], answer: "$26", why: "Los Angeles County charges $26 for one business name and one registrant, plus $5 for each additional name or registrant. One of each here: $26." },
        { label: "Send with the statement", kind: "checks", options: ["A Secretary of State print-out showing the LLC is active and in good standing", "A notarized Affidavit of Identity", "A copy of the operating agreement", "The newspaper's proof of publication"], answer: ["A Secretary of State print-out showing the LLC is active and in good standing", "A notarized Affidavit of Identity"], why: "The County Clerk requires a Secretary of State print-out for an LLC registrant and a notarized Affidavit of Identity with every statement. The operating agreement isn't filed, and proof of publication comes later, after the notice runs." }
      ] },
    { t: "order", q: "Put the steps from filing to renewal in order, for the compliance calendar.",
      items: [
        "File the statement with the County Clerk, with the $26 fee, the print-out and the affidavit",
        "Publish the statement in an adjudicated Los Angeles County newspaper once a week for four weeks in a row, starting within 30 days of filing (the County's pages also mention 45 days: calendar the earlier date and flag it)",
        "File the newspaper's proof of publication with the County Clerk",
        "Calendar the renewal before the statement expires, five years from the filing date"
      ] }
  ]
},
/* ---------------- F4: Seller's permit and city business tax ---------------- */
{
  filing: true,
  title: "Prepare the Seller's Permit and City Tax Registrations",
  minutes: 12,
  brief: ["Prepare the LLC's seller's permit registration and its City of Los Angeles business tax registration, and the start-up license list."],
  task: "It is Wednesday, December 16, 2026. The EIN has come in. Atty. Ashford wants the LLC's seller's permit registration and its City of Los Angeles business tax registration prepared for her review, and the start-up license list checked. Work from the 📁 Case file.",
  exhibits: [
    { label: "Email from Atty. Ashford (9:30 a.m.)", content: "From: Victoria Ashford\nTo: Legal Assistant\nDate: 12/16/2026 9:30 a.m.\nRe: Ember & Tide Studio, LLC - permits and registrations\n\nThe EIN confirmation is in the file. Please prepare, for my review:\n1) The state seller's permit registration for the LLC. They sell candles from the studio, online and to boutiques, all year. The weekend markets are extra sales events, not their place of business.\n2) The City of Los Angeles business tax registration. The studio is inside the City. The CPA projects 2027 gross receipts of about $85,000.\n\nThen check the start-up license list against the facts. Anything you're unsure applies, list it as a question for me rather than leaving it off." },
    { label: "IRS EIN confirmation (summary)", content: "EIN ASSIGNED (summary, training mock-up)\nName: EMBER & TIDE STUDIO, LLC\nEntity No. (Secretary of State): 202619340512\nEIN: 93-1847260\nDate assigned: 12/15/2026\nAddress: 2740 Fletcher Drive, Los Angeles, CA 90039" },
    { label: "Intake notes: operations", content: "Ember & Tide - operations (from intake, 12/03/2026)\n- Product: soy candles, room sprays and reed diffusers, made at the studio (wax melted on electric melters).\n- Sales: online shop, wholesale to about 12 boutiques, and a booth at 2-3 weekend markets a month.\n- No food, drink or alcohol is sold. No cannabis products.\n- Two part-time employees planned for March 2027.\n- Maren holds a seller's permit as a sole proprietor (since 2024), which she uses for her current sales." }
  ],
  steps: [
    { t: "choice", q: "Maren texts: 'Can the LLC just keep using my seller's permit?' What's right?",
      options: [
        { a: "No: a seller's permit isn't transferable. The LLC is a new owner and registers for its own; Maren's sole-proprietor account is flagged for Atty. Ashford, since it is closed once Maren stops selling as a sole proprietor", ok: true, fb: "A permit belongs to the owner it was issued to. The new LLC registers for its own, and Atty. Ashford decides on the timing for Maren's." },
        { a: "Yes, as long as the business name stays 'Ember & Tide'", ok: false, fb: "The permit belongs to its owner, not the trade name. The owner is changing to the LLC." },
        { a: "Yes, until her permit expires", ok: false, fb: "The LLC is a new owner: it needs its own permit now." },
        { a: "The LLC needs no permit, because it sells online", ok: false, fb: "Selling tangible goods like candles in California needs a seller's permit, online or not." }
      ] },
    { t: "form", portal: "State Tax Agency · Seller's permit registration (training mock-up)", host: "taxagency.state.example/register/sellers-permit", form: "Register a business · Seller's permit",
      q: "Register the LLC for its seller's permit, from the EIN confirmation, the filing notice details and the operations notes.",
      fields: [
        { sec: "1. The owner", label: "Ownership type", kind: "select", options: ["Sole proprietorship", "General partnership", "Limited liability company", "Corporation"], answer: "Limited liability company" },
        Object.assign({ label: "Legal name" }, LLC, { why: "The owner's legal name, exactly." }),
        { label: "Doing business as (DBA)", re: "^ember\\s*&\\s*tide$", answer: "Ember & Tide", why: "The trade name on the fictitious business name statement." },
        { label: "Secretary of State entity number", re: "^202619340512$", answer: "202619340512" },
        { label: "Federal EIN", re: "^93\\s*-?\\s*1847260$", answer: "93-1847260", why: "From the EIN confirmation." },
        { sec: "2. The permit", label: "Permit type", kind: "radio", options: ["Seller's permit (a permanent place of business)", "Temporary seller's permit (one location, 90 days or less)"], answer: "Seller's permit (a permanent place of business)", why: "They sell all year from the studio. A temporary permit is for selling at one place for 90 days or less; the markets are extra events, not their place of business." },
        { label: "Fee", kind: "select", options: ["No fee", "$26", "$70", "$100"], answer: "No fee", why: "There's no fee for a seller's permit (the agency may ask some businesses for a security deposit)." }
      ] },
    { t: "form", portal: "City Finance Office · Business tax registration (training mock-up)", host: "finance.city.example/register/business-tax", form: "New business tax registration",
      q: "Register the LLC with the City of Los Angeles for its business tax registration certificate.",
      fields: [
        { label: "Is the business located inside the City limits?", kind: "radio", options: ["Yes", "No"], answer: "Yes", why: "Atty. Ashford's email: the studio is inside the City." },
        Object.assign({ label: "Business location" }, STREET),
        { label: "Ownership type", kind: "select", options: ["Sole proprietorship", "Limited liability company", "Corporation"], answer: "Limited liability company" },
        { label: "Projected yearly gross receipts", kind: "select", options: ["$100,000 or less", "More than $100,000"], answer: "$100,000 or less", why: "The CPA projects about $85,000 for 2027." },
        { label: "Small business exemption", kind: "radio", options: ["Claim it, and calendar each year's renewal to file on time", "Nothing to do: it applies automatically", "Not available to an LLC"], answer: "Claim it, and calendar each year's renewal to file on time", why: "The City's small business exemption is for registered businesses with gross receipts of $100,000 or less, and only if each year's renewal is filed on time. Missing the renewal loses it." }
      ] },
    { t: "choice", q: "Check the start-up license list Atty. Ashford asked for. Which list is right for Ember & Tide?",
      options: [
        { a: "Seller's permit · City business tax registration · fictitious business name statement · state employer payroll account before the March hires · a question for Atty. Ashford: does the studio's zoning and occupancy allow candle making (melting wax)?", ok: true, fb: "Every registration the facts call for, the payroll account before the first hire, and the one thing you can't settle from the file, listed as a question for the attorney, as she asked." },
        { a: "Seller's permit · City business tax registration · fictitious business name statement · county health permit, because they make a product", ok: false, fb: "A health permit is for food. Candles aren't food. And the payroll account for the March hires is missing." },
        { a: "Seller's permit · City business tax registration · fictitious business name statement · an alcohol license for the weekend markets", ok: false, fb: "They sell no alcohol (intake notes). The payroll account for the March hires is missing too." },
        { a: "Only the seller's permit: the LLC's state registration covers the rest", ok: false, fb: "The state registration forms the LLC; it doesn't register it with the City, the county or the tax agencies." }
      ] }
  ]
}
);
})();
