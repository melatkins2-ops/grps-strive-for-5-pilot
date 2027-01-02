# GRPS Attendance Playbook — Interactive (Strive for Less Than 5)

The GRPS Attendance Playbook made interactive and easier to use. It's a static site published with GitHub Pages and has no build step.

**Live:** https://melatkins2-ops.github.io/grps-strive-for-5-pilot/

## What's in it

| Area | What it does |
|---|---|
| **Home** | First visit: pick your role with one of six buttons. After that it asks "What do you need to do?" and lists the five most common jobs for your role (Principal, Teacher, Family Support Specialist, Secretary, KSSN Coordinator, District staff). Your part by tier, tools and lessons open below. |
| **Team meeting** | The Attendance Team's monthly cycle: 1 Look schoolwide (a four-question data talk using U-CHRON 028, 032, 031 and ATD406/ATP405 in Synergy; no typing, answers saved by month), 2 Strengthen Tier 1 (rate the six practices, choose one schoolwide move, grade-level challenge), 3 Target groups (where chronic absence is concentrated, early warning, systemic fixes), 4 Individual plans (reviews due, escalation framework). The timed meeting agenda follows the same steps. |
| **Help a scholar** | Tier 2 and 3: a guided flow from days absent to a matched plan, My plans with Day 10/20/30 reviews (school days, from the district calendar), and practice cases. |
| **Calendar** | The 2026-27 attendance calendar built on the GRPS district calendar: family messages before breaks, welcome-backs, team data reviews and recognition, filtered by role, downloadable as an .ics file. |
| **Resources** | The family message bank (texts, emails and call scripts for each attendance moment, English and Spanish, with copy buttons), the intervention library (17 needs by root cause, with steps, owner and signs it's working), the seven Playbook chapters, the Synergy attendance report guide (filtered by daily or period schools, tagged counts-only vs. lists scholars), nine short lessons by role (with a check-yourself question), the resource search, and scripts and handouts. |
| **Families** | "Should my child go to school today?", why every day counts, tips and where to get help, in English and Spanish. |

## Strive for 5 Professional Learning
**Live:** https://melatkins2-ops.github.io/grps-strive-for-5-pilot/professional-learning/

The course is in `professional-learning/`: the Foundation, four practice cases, the attendance team module, the Field Kit and the Our data page.

**To update the data after each checkpoint:** change `professional-learning/data.js`, then the checkpoint wording in `views.data` and the home page rate in `professional-learning/app.js`, then the `?v=` tag in `professional-learning/index.html`. Use totals by grade and school only. Never add a file that lists scholars. Compare the same checkpoint year to year (Semester 1 with Semester 1).

## Absence levels
- **Tiers** follow the GRPS Attendance Support & Escalation Framework (April 2026): Tier 1 is 0–9%, Tier 2 is 10–19% and Tier 3 is 20% or more.
- **Category names** follow the Playbook: Satisfactory (under 5%), At risk (5–9.9%), Moderate chronic (10–19.9%) and Severe chronic (20% or more).

## Privacy
- Schoolwide step 1 is a data talk: the team reads the reports in Synergy and answers four questions. No data is entered. Reports that list scholars by name, like U-CHRON 027, stay in Synergy. If a loaded spreadsheet has name, ID, birthdate, address, phone, email or parent columns, they are removed before anything is read, and no scholar is ever listed.
Your role, lesson progress, plans, Tier 1 ratings, the monthly schoolwide move, reading progress and the language choice are stored only in the browser on that device. Uploaded data files are read in the browser and never sent or saved anywhere. Use local IDs, never scholar names.

## Files
- `index.html` — page shell
- `css/app.css` — styles
- `fonts/` — Oswald and Barlow (OFL), self-hosted
- `js/engine.js` — search engine, resources, intervention map, scenarios
- `js/playbook.js` — Playbook chapters, links, interactive pieces, Families, Team Room agenda
- `js/systems.js` — Tier 1 practices and the Schoolwide monthly cycle
- `js/roles.js` — role pages, attendance calendar and lessons
- `js/kit.js` — family message bank and intervention library
- `js/icons.js` — colored icons beside lists
- `js/tools.js` — guides and templates as printable pages (`#tool/caring`, `#tool/plan` and so on)
- `photos/` — GRPS photo on Home
- `js/app.js` — routing, guided flow, plans, data dashboard
- `attendance_qa_v2.html` — regression runner (25 scenarios)
- `Strive_for_Less_Than_5_Playbook.pdf` — the original Playbook
- `tools/` — templates and guides

## Updating the site
The CSS, scripts and logos load with a version tag (`?v=…` in `index.html`). When you change any of them, change the tag so browsers fetch the new files instead of an old saved copy.

## QA
Open `attendance_qa_v2.html` and run the test set. All 25 scenarios should pass.
