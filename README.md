# LSH Business Law: staff edition

A self-paced copy of the Business Law Track for Legal Support Help staff, copied from the trainee course with everything a trainer runs removed.

- **5 days, all open from the start.** Slides, handouts, Knowledge Checks, Practice Lab, Live Shift and Filing Desk are the same as the trainee course and grade themselves. The pass mark is 80; anything can be taken again and the best score stands.
- **Removed:** rankings, the Batch Sheet, Presenter view, trainer feedback on scores, trainer-unlocked videos, automatic attendance, and trainer / classroom wording.
- **Its own records.** The shared course KV under the prefix `blstaff:`, never the trainee course's `bl:`.
- **Sign-in is through the LSH Training Portal only,** with a ticket for the topic `STAFF BUSINESS LAW`.
- **Where it lives:** the `staff-edition` branch of this repository. Never merge it into the trainee course's branch; corrections go the other way (merge the course's branch into this one).
- **Worker:** `staffcle-business-law`, deployed from `staff-edition`. No Durable Object (the Cloudflare account is at its limit).
- `.github/scripts/staff-walk.cjs` opens every page as staff and as an admin, and fails if anything trainer-run comes back.

The rest of this file is the original course's README. Where it describes trainer features, or gives the names `businesslawtraining`, `bl:` and `BUSINESS LAW`, the list above is what holds here.

---

# LSH Business Law Track

Business Law Training (5 days) runs on the standard LSH course engine, in the same format as the Real Estate Law, Family Law, CM and EA / PA courses:
- the Elite dashboard design;
- big and bold type (`css/bl-bold.css`);
- the LSH Nexus design standard (`css/lsh-nexus.css`, loaded last): presentation only. It sets the Nexus tokens: Midnight Navy #1A2238, the gold gradient, Plus Jakarta Sans, Merriweather on the Module hero, Knowledge Check and Scorecard titles, and the standard radii. Lesson content (every page of the lesson player, the objectives and the Practice Lab) is set in League Spartan, the LSH standard. It changes no route, handler, storage key or score;
- the LSH Academy UI architecture (`css/lsh-academy.css` and `js/bl-academy.js`, loaded last), the Legal VA Foundational Track's locked layout. Tokens: Deep Navy #0F172A / #1E293B, Amber #F59E0B / #D97706, white cards with #CBD5E1 borders and 12px corners, Emerald / Amber / Coral for passed / in progress / below the mark, JetBrains Mono for figures. Its views:
  - **Top bar** (Variant A): 📚 Dashboard · ✍️ Knowledge Check (each day's check, with your best) · 🔓 Open Lessons (every day's lesson, check, lab and handouts) · 👁 Switch View and 🛡 Admin (a trainer's) · 🎓 LSH Academy Index. The active pill is amber. A trainer's Switch View shows the course as a new trainee sees it.
  - **Dashboard**, in four tiers: the hero; the 🧰 Know Your Tools card beside five KPI tiles (Program complete, Lessons finished, Ranking, Batch Sheet, Tests today); and a 4 × 2 grid of the five Day cards, the Practice Lab and Knowledge Check cards, and LSH Atlas.
  - **Classroom Activity** (each day's Training Agenda): the Activity & Task Sequence and Today's Focus in a 35 / 65 split, with an animated flow of the day.
  - **Lesson player**: the module banner with a gold progress bar, and a footer of ← Previous · 🗺 Map · a dot per station · NEXT UP · Next →. Each slide has a 💡 Key takeaway under it, one of its section's key points (`js/bl-takeaways.js`, built from `sections[].keyPoints`).
  - **Practice Lab**, laid out as the LSH Settlement and Liens labs are: a light breadcrumb bar (← Back to the Practice Lab · PRACTICE LAB · DAY N · ACTIVITY k OF n · the activity · Return to Day N); Day N's Activities down the left (green ✓, a navy pill with a gold number for the current one, grey circles for the rest, each with its status, and 🧪 Every activity under them); and the activity on a flag panel: its title centred over its pills (🎯 Activity a of N, Task k of n, Score so far), then 📁 the Case file (the assignment and every exhibit as papers, scrolling as a stack) beside the Legal Desk, a website in a browser window (its menu of apps, what is open, and 🎯 Your move). The Live Shift shows 📥 Incoming (the event in full, then what is still to come and the desk rules) in the Case file's place. Each activity opens on its brief: SKILL ACTIVITY, Your Task, 💡 Tips, Your Case, What to do, and 🖥 Sign in · 📁 Case Files · 📄 Handouts. 🧪 Every activity shows every day's activities on one screen.
  - **Batch Sheet** (the trainer's Scorecards): ⟳ Update all scores and a colour-graded 🏆 Weekly Ranking;
- the standard EA PA Scorecard and Admin shell;
- standard routing: trainees sign in once on the LSH Training Portal and open the course from there.

Inside the course, a trainee goes from the Day cards to the day's **Before you start** objectives page, then through the day's steps one at a time. Each slide of the deck is a step, followed by the Knowledge Check and the Handouts; a day completes on its steps. The Practice Lab is not a step of the deck: as in the CM and EA / PA courses, it opens on its own page from the Day card's 🧪 Practice button, the 🧪 row of the Training Agenda and the day's wrap-up. The course also has Presenter view with speaker's notes, the 🏅 Scorecard and the Admin batch scorecard.

Every page fits one screen with no scrolling at 1280×720 and up (`.github/scripts/fit.cjs` checks 1366×768, 1440×900, 1920×1080 and 1280×720, the Dashboard included). A pane whose content is longer than its room scales its content down (never below 55%) rather than scroll: the Legal Desk's panes, the Training Agenda, the Knowledge Check and the Practice Lab's activity list (`js/bl-desk.js`). The trainee's 🏅 Scorecard shows one day at a time on Day tabs and scales to the window (`js/bl-onescreen.js`); it prints in full.

| Day | Title | Deck slides | Practice Lab |
|---|---|---|---|
| 1 | Business Law Foundations and Legal Assistant Responsibilities | 93 | The Thornquist File |
| 2 | Entity Formation, Governance & Intellectual Property | 107 | The Lindqvist File |
| 3 | Contracts, Transactions & Bankruptcy | 110 | The Takahara File |
| 4 | Business Litigation, Compliance & Mergers | 105 | The Valdivia File |
| 5 | Legal Tech, Case Management & Certification | 101 | The Halvorsen File |

- **Practice Lab:** each day has 5 activities on one client file at the fictional Ashford Business Law Group in Los Angeles, supervised by Atty. Victoria Ashford, plus a ▶ **Live Shift**. Each activity takes about 10 minutes and mixes single-choice, select-all and ordering tasks.
  - **Legal Desk** (`js/bl-desk.js`): every activity runs on the firm's workstation. Atty. Ashford's assignment comes as a chat, and each exhibit opens in its own app (Mail, Matter File, State Portal, Court, Messages, Documents), with the task beside it.
  - **Live Shift** (`liveShift` in `content/dayN.json`): 5 timed events arrive through the day (a call, a text, an email, a portal notice, a calendar alert). For each, the trainee makes the call and writes the reply. Scoring per event: 60 for the right call, 30 for the reply's key points and 10 for answering in time. A model reply is shown afterwards.
  - **🗂 Filing Desk** (`js/bl-filing.js` for Day 1, `js/bl-filing-d2.js` … `-d5.js` for Days 2–5): hands-on filings on each day's client file, listed under the day's activities. The trainee fills in mock portals field by field from the 📁 Case file. Day 1: the Articles of Organization (LLC-1), the Statement of Information (LLC-12), the Los Angeles County fictitious business name statement, and the seller's permit and City business tax registrations. Day 2: the stock ledger and certificates, the corporation's Statement of Information (SI-550), a federal trademark application and an apostille request. Day 3: a notice of stay (CM-180) after a Subchapter V filing, the 341 meeting follow-up and its deadlines, a demand letter and an NDA's signature block and e-signature envelope. Day 4: e-filing a complaint, the proof of service and response date, a UCC-3 termination and the post-closing Statement of Information. Day 5: the conflict check and matter opening, the engagement letter, reserving a motion hearing with its court-day deadlines, and the continued case management conference. Each field is a point, with the reason for a miss; a date field takes any usual way of writing the date. Each decision (a choice: usually a call that belongs to the attorney) is a gate: one wrong call caps the run at 79, below a pass, and the end screen says why. Nothing is filed: the work goes to the attorney for review. A filing is saved and shown like an activity (✓ Best N) but isn't part of the lab's score, so a lab already finished stays finished. The portals are training mock-ups, not any agency's site.
    - 🤖 **Claude reads the reply** when the Worker has `ANTHROPIC_API_KEY`. It decides which key points the reply makes by meaning (not by matching words), adds a line of feedback, and answers back as the person written to. The scoring above does not change. When Claude can't answer (no key, an error or a refusal), the keyword check grades the reply as before. The code is `claudeGrade` in `worker.js` (`POST /api/ai/grade`) and `sendReply` in `js/cs-practice.js`.
  - The page (`js/bl-lab.js`) lists the activities with each one's best. Each activity is started, graded and run again on its own. The lab's score (out of 100) is the average of the activities' bests, with one not yet run counting 0; it is what the Scorecard reads.
- **Knowledge Check:** each day has 20 questions, with feedback on every answer, scored out of 100. The pass mark is 80 on every graded piece.
- **Legal review:** the slides have been corrected (December 2026). 26 corrections across the five days (Day 1: 6, Day 2: 4, Day 3: 8, Day 4: 7, Day 5: 1) are drawn onto the slide images; each day's `updates` lists what changed, on which slides, with official sources, and the deck marks those slides "Updated". The untouched originals are kept in `assets/slides/original/`. To correct another slide, use the slide-correction steps below.

## Edit content
Each day lives in `content/dayN.json`, which holds:
- the slide text and sections;
- the objectives (`learningOutcomes`);
- the legal `updates`;
- `practiceLab`, `liveShift` and `knowledgeCheck`.

After any edit, rebuild:

    python3 scripts/build_course.py        # validates every day (counts, answer indexes, slide references, archived originals)
    python3 tools/build_platform.py        # writes decks/bl-dayN, handouts, js/cs-course.js, js/bl-practice.js, js/cs-decks.js

The day's closing "Thank You" slide is left out of the deck and the handout (`deck_slides` in `tools/build_platform.py`): the deck isn't the end of the day, so it must not close the day before the Knowledge Check and the Practice Lab are done. The day's wrap-up step is its ending.

Use `--no-images` to skip re-encoding the slide images and the PDF handouts when only text changed.

## Slide corrections
- **Corrections:** `content/slide_revisions/dayN.json`. Each entry is a set of text patches drawn over the original slide.
- **Originals:** `assets/slides/original/dayN/K.webp` is the untouched copy of each corrected slide (never edited). Re-rendering creates it.
- **Re-render:** `python3 tools/revise_slides.py [N:K ...]`. This needs Node with Playwright, plus Pillow. Then add the change to the day's `updates` and run `tools/build_platform.py`.

## Hosting
- **Worker:** the Cloudflare Worker is `businesslawtraining` (`wrangler.json`). Workers Builds deploys every push to `main`.
- **Storage:** the shared `LSH_KV` namespace, under the `bl:` prefix.
- **Portal tickets:** only tickets for the Portal topic `BUSINESS LAW` are accepted.
- **Addresses and the Back button:** each page opened has an address (`#/dashboard`, `#/day/2`, `#/player/2`, `#/lab/3`, `#/scorecard`…), so the browser's Back and Forward move through the course and an address opens its page once signed in. A lesson's steps are one entry: Forward returns to the step you left (`remember` / `applyRoute` in `index.html`).
- **Access closed on the Portal** (`access:blocked`): the trainee can't sign in again, leaves every list, and a session they already hold is refused (401, `access-offboarded`) at their next save or session renewal, so the page signs them out with the reason.
- **Secrets on the Worker:** `MASTER_ADMIN_PASSWORD`, and `PORTAL_SSO_SECRET` (the same value the Training Portal signs its tickets with).
  - Optional: `ANTHROPIC_API_KEY`, for Claude grading of the Live Shift replies. The default model is `claude-opus-5-6`, which needs the Anthropic organization's 30-day data retention; set a `CLAUDE_MODEL` variable to use another model. `/api/version` shows whether the key is set. Claude grades only in secure mode, never for a blocked trainee, and at most `AI_DAILY_LIMIT` (a variable, default 150) replies per trainee per day; beyond that the keyword check grades.
- **The Portal side:** the Training Portal needs this course in its LSH Academy Index, pointing at the Worker's address.

## Checks
`.github/workflows/checks.yml` runs the site check, the SSO rules, a Worker dry-run build, the browser smoke, fit, load-fail (a failed read never saves over a trainee's record) and contrast tests, and the Claude grading test (`ai-grade.cjs`, against a stand-in for the Claude API). To run them locally, start a fresh server for each run (it keeps trainee records in memory):

    MASTER_ADMIN_PASSWORD=ci-admin PORTAL_SSO_SECRET=ci-portal node .github/scripts/server.mjs 8787 &
    node .github/scripts/smoke.cjs http://localhost:8787/
