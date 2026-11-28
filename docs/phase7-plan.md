# GABAY Phase 7 plan

Phase 7 makes GABAY presentable to each audience. It is split into four parts, one per session.
Build only the part the prompt asks for. The design source is docs/plan.md ("Dashboards", "Service
Portal", "Adviser Workspace").

Status: **7a done**, **7b done**, **7c built** (2026-11-28; portal UI checks pending), program overview polish done, **7d built**
(2026-11-28; form layout check in the PDI pending).

Ground rules for every part:
- Fake data only. Program heads never see a student name, ID or case.
- Stop and ask before: global scope, deleting data, real email, more than 10 Gemini calls.
- If Fluent cannot build something (dashboards, UI Builder, portal pages), say so and give
  click-by-click PDI steps instead.

## Design brief (all of Phase 7)

- ServiceNow's native look. No gradients, glow, or glassmorphism.
- One accent color (blue, `alert--info` #0079CC and its tints). Red / orange / yellow only for risk
  levels (high / medium / low).
- No sparkle icons or "AI-powered" badges.
- Chart titles state the finding, not the metric name; the metric goes in the chart description.
  Sorted bars over pies. Max 4 charts per dashboard (a single number tile or a record list is not a chart).
- Plain, human copy. Helpful empty states that say why it is empty and what fills it.

---

## 7a. Nightly program stats (DONE)

- Table `x_2252533_gabay_program_stat` (Program Stats): one row per program per Manila day. Counts only:
  active students, risk high / medium / low / not scored, declining trend, cases open / awaiting review /
  needs info / opened last 7 days / confirmed / dismissed, referrals open / past follow-up due, and the
  four referral outcomes. No student, case, referral or user reference, no free text.
- Script include `ProgramStats` (src/server/stats/ProgramStats.server.js), job **GABAY - Nightly program
  stats** at 3:00 AM Asia/Manila (active). Same-day re-runs update rows, never duplicate.
- ACLs: program_head and admin read; only admin writes. Program Stats is the only GABAY table a program
  head can read. Menu module **GABAY > Program Stats** (program head, admin).
- Scripts: `run-program-stats.js` (run now + cross-checks), `test-program-head-access.js` (global,
  read-only impersonation test).
- Also in this session: `x_2252533_gabay.followup_minutes` is no longer shipped with the app. It is
  created once by `scripts/create-followup-property.js` (10080), so redeploys keep a demo value.

Known gaps for 7b to decide: no "median days to adviser review" column yet (needs the decision time:
either a `decided_on` field on the case or reading `task_sla`, which needs a cross-scope read). Program
heads see all programs (one test program head); per-program filtering would need a program field on
the user or group.

## 7b. Dashboards (DONE, built in Fluent)

Fluent SDK 4.14.3 has a `Dashboard` API (par_dashboard), so all three dashboards are code in
`src/fluent/dashboards/dashboards.now.ts`, with a GABAY menu link each. No UI steps needed.

Data changes made for 7b:
- At-Risk Case **Decided on** (`decided_on`): set by the "Validate adviser decision" rule the first time
  the adviser records any decision. Kept if the case later goes back to the adviser. Admin-only write.
- Program Stats: `cases_reviewed`, `median_review_days` (case opened -> Decided on, all reviewed cases)
  and `is_latest` (true only on each program's newest row; dashboards read `is_latest=true`).
- Student **Latest snapshot** (`latest_snapshot`): kept current by the risk scan, so the adviser
  dashboard can filter "latest trend is declining". Hidden from counselors.
- Fixed in ProgramStats: `addQuery('sent_on', 'ISNOTEMPTY')` matched nothing (two-argument form means
  "equals the text ISNOTEMPTY"), so referral counts and outcomes were always 0. Now `addNotNullQuery`.
- `scripts/backfill-phase7b.js`: one-time fill of Decided on (from the case audit history) and Latest
  snapshot. Re-runnable.

**Before the demo, re-read every finding-style title** against the data (titles were written on
2026-11-28 from 60 students, 25 cases, 1 decision, 1 referral, 30 AI calls on one day):
| Dashboard | Title | True while |
| --- | --- | --- |
| Program overview | (replaced by action titles in the dashboard polish below) | |
| AI governance | So far the AI has run on test days, not daily work | AI calls on only a few days |
| AI governance | Most AI drafts are still waiting for an adviser to act | most AI Log rows have no user action |
| AI governance | About 3 in 4 AI calls succeed; the rest used the template or failed | success is about 75% |
| AI governance | Successful AI calls answer in a few seconds | avg latency of successes under about 5 s |

Found in 7b, FIXED before 7c: the same two-argument `ISNOTEMPTY` bug in
`src/server/security/query-filters.ts` (counselor referral lookup, so counselors may see no referrals
through the query rule) and `scripts/reset-demo.js` (full reset without a student matches no cases),
plus the counselor ACL scripts (student read, shared note read). All now use `addNotNullQuery`.
Verified with `scripts/check-counselor-referrals.js` (old form 0 rows, new form 1) and a full
reset preview (25 cases).

Original 7b brief:

1. **Program chair** (role program_head), from Program Stats only:
   students by risk level per program (latest stat_date), cases opened per week (cases_opened_7d over
   time), awaiting review, referral outcomes. Never point a program-chair widget at case, referral,
   student or snapshot tables.
2. **Adviser** (role adviser): my open cases by state; overdue follow-ups (referrals with due_date
   in the past, sent, active, case assigned to me); my students whose latest trend is declining.
   ACLs already limit rows to the adviser's own advisees.
3. **AI governance** (role admin), from AI Log: calls per day, accepted / edited / rejected
   rate (user_action), fallback rate (status), average latency_ms. Optionally by feature and model.

Check first whether Fluent can create the report/indicator records; if not, give PDI click steps.

### Program overview polish (DONE, 2026-11-28)

The program-chair dashboard was reworked after 7b. Program overview titles now **suggest an action**
(the other two dashboards still state the finding). Layout: one-line intro, a row of 4 number tiles,
then 4 charts.
- Tiles: high-risk students (SUM risk_high), cases waiting for an adviser, median days to adviser review,
  referrals resolved. All read `is_latest=true`.
- New Program Stats column `median_review_days_all`: the median over all programs' reviewed cases, the same
  value on every row of a day, so the tile's AVG returns it exactly (a median of medians would be wrong).
- New Program Stats column `from_snapshots` ("Rebuilt from snapshot history") and
  `ProgramStats.backfillFromSnapshots(weeks)`: rebuilds past rows from the weekly Risk Snapshots. Counts
  only: active students, risk levels, not scored, declining, cases opened in the 7 days up to that date.
  Other counts stay empty (past case and referral states cannot be rebuilt honestly). Uses today's
  programs and active flag. Never overwrites a nightly row; re-runs update its own rows.
  Run with `scripts/backfill-program-history.js` (ran 2026-11-28: 7 days, Oct 10 to Nov 21, 14 rows).
- Charts: risk level per program (sorted bar), **high-risk students per program over the term** (new line,
  one series per program; default series colors), cases opened per 7 days (line), referral outcomes.
  The "median days to review" bar became the tile.

Action titles (still check against the data before the demo):
| Chart | Title | Fits while |
| --- | --- | --- |
| Risk per program | Plan outreach for the programs with the most high-risk students | there are high-risk students |
| High-risk trend | Ask advisers about any program whose line is climbing | the lines rise (0 to ~10 per program on 2026-11-28) |
| Cases opened | When new cases spike, check that advisers have time to review them | always (it is a watch rule) |
| Referral outcomes | Follow up where referrals end in no-shows or are declined | always (it is a watch rule) |

## 7c. Service Portal (BUILT in Fluent, 2026-11-28)

Fluent 4.14.3 has SPPage, SPWidget and CatalogItemRecordProducer, so everything is code in
`src/fluent/portal/`. Pages open in the standard portal (`/sp?id=...`):
- `x_2252533_gabay_support_plan` (student, admin): widget "GABAY My support plan". Sent referrals
  (service, counselor, office, contact, plain status), the student's own requests, campus services.
- `x_2252533_gabay_ask_support` (student, admin): intro + record producer **Ask for support**.
- `x_2252533_gabay_raise_concern` (faculty, admin): intro + record producer **Raise a concern about a
  student** + widget "Concerns you raised" (status only).
- Producers: catalog "Service Catalog", new category "Student support", user criteria "GABAY students" /
  "GABAY faculty" (both include GABAY admin). Scripts set student, source (self / faculty),
  `concern_category` (new case field), description, short description and assigned_to = the student's
  adviser, then redirect back to the GABAY page. The faculty script rejects a student outside their classes.
- Access: Student query rule now gives a student their own row and faculty the students in their classes;
  case query rule (`filterCase`) gives students/faculty only cases they opened; referral query rule gives a
  student their own sent referrals. New ACLs (`acl-portal.now.ts`): faculty read students in their
  classes, and field ACLs on student_id / user / section for the lookup. No case or referral ACLs for
  students or faculty: the widgets read server-side and show only whitelisted fields.
- Each portal case gets an AI summary like any new case: 1 Gemini call if the student has AI consent.
- One open case per student (decided 2026-11-28): if the student already has an open case, a portal
  submission is added to it as an adviser-only Case Note (Portal source, Concern category), the new source is
  listed in the case's **Also raised by**, a work note is added, and a needs-info case goes back to Open. No
  second case, so no extra AI call. Script include `GabayPortal`; the portal message is the same either way.
  The nightly scan already updates the one open case, so scan and portal now agree.
- Urgent-help note on both intro pages: 911, all NCMH lines, Tawag Paglaum-Centro Bisaya and the guidance
  office (both placeholders until filled in the page intro instance options in Portal Designer).

Original 7c brief:


1. Student **"My support plan"** page: the student's own referrals and services, in supportive
   wording only. Never the words "at-risk", "risk score" or "risk level".
2. Student **self-referral** record producer: creates a case with source = Self-referral, assigned
   to the student's adviser.
3. Faculty **"Raise a concern"** record producer: student lookup limited to students in the faculty
   member's classes, category, description; creates a case with source = Faculty concern.
4. ACLs / query rules so students see only their own records and faculty only concerns they raised.

## 7d. Case form polish (BUILT, classic form, 2026-11-28)

What was built:
- At-Risk Case form (`src/fluent/tables/at_risk_case.now.ts`), still one section so tabbed forms cannot hide
  the AI draft. Order: who and how urgent (number, student, source, also raised by, concern / state,
  assigned to, priority, risk level, risk score), short description, then a blue info annotation
  "AI-generated: review before use..." with AI status, AI summary and AI recommendations, then the decision
  (decision, selected service, decided on, adviser comment, dismissal reason), then evidence and notes
  (description, latest snapshot, work notes, activity).
- `GabayAI._sign`: when a referral note comes back (AI or template), Final note gets the adviser's real
  name (case Assigned to) and title (or "Academic adviser") added in the PDI. Any model sign-off
  ("Sincerely,", "[Adviser Name]") at the end is dropped first. AI draft note stays exactly as returned.
  An existing Final note is never changed, so referrals drafted before 7d are not re-signed.
- `GabayAI._redact` also removes the adviser's name, first / last name, user name and email (whole words)
  from free text before it goes to Gemini (the adviser comment and the case summary in the referral payload).
- `scripts/test-referral-signature.js` (read-only, no Gemini call): 7 checks, all PASS on 2026-11-28,
  including "no adviser identity in any referral-note AI Log input".

Original 7d brief:

1. Move the AI section (AI summary, AI recommendations, AI status, "AI-generated: review before use")
   near the top of the At-Risk Case form.
2. Referral note signature with the real adviser name: added **locally** after the AI draft returns
   (e.g. in GabayAI or the referral flow), never included in the Gemini payload. Verify in the AI Log
   redacted input that no adviser name is sent.
