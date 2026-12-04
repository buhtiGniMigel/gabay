# GABAY manual QA checklist

For the current presentation release, start with the [presentation QA runbook](presentation-qa-runbook.md). The phase checks below retain historical sample counts and setup details.

For a groupmate testing GABAY on the PDI (https://dev392788.service-now.com) without having seen the
project before. Work top to bottom. Every test says **who to be**, **where to click**, and **what you
should see**. Tick each box; if a result differs, note the step number and what you saw.

All data is fake. Student IDs start with `GBY-`. "Juan Dela Cruz" (GBY-0001) is the demo student.

## 0. Before you start

**0.1 Log in** as the PDI admin (ask the project owner for access; never share passwords in chat).

**0.2 How to impersonate a test user**
1. Click your profile picture (top right) > **Impersonate user**.
2. Type the user's name (table below) and pick it.
3. To go back: profile picture > **End impersonation**.

| Name in the picker | Role | Used for |
|---|---|---|
| Test Adviser A | Adviser | Advisees in BSIT IT-2A (includes Juan, GBY-0001) |
| Test Adviser B | Adviser | Advisees in BSCS CS-2A |
| Test Counselor | Counselor | Receives referrals for every service |
| Test Faculty | Faculty | Teaches all enrollments; raises concerns (Phase 7c) |
| Juan Dela Cruz | Student | The demo student (user name `gabay.student.juan`) |
| Test Program Head | Program head | Program-level stats only (Phase 7) |
| Test GABAY Admin | GABAY admin | Full GABAY access, runs scans |

Test users have no passwords; impersonation is the only way to "be" them.

**0.3 How to open a list.** Type the list name in the navigator filter (top left, "Filter") and press
Enter, for example `x_2252533_gabay_student.list`. Or use the **GABAY** menu in the navigator.

**0.4 Before a demo:** reset Juan only (keeps everyone else's cases and AI summaries):
`node scripts/reset-demo.mjs --student GBY-0001 --preview`, then without `--preview`, then click
**Run risk scan now** (test 4.4).

---

## Phase 2: Roles and access

- [ ] **2.1 Roles exist.** As admin, open **User Administration > Roles**, filter Name starts with
  `x_2252533_gabay`. Expect 6 roles: adviser, counselor, faculty, student, program_head, admin.
- [ ] **2.2 Test users have roles.** As admin, **User Administration > Users**, search `gabay.`.
  Open each of the 7 users > **Roles** tab. Expect exactly the role in the table in 0.2.
- [ ] **2.3 Adviser sees only own advisees.** Impersonate **Test Adviser A**. Open
  `x_2252533_gabay_student.list`. Expect 30 students, all section IT-2A, adviser Test Adviser A.
  Expect **no** message like "rows removed by security constraints".
- [ ] **2.4 Other adviser.** Impersonate **Test Adviser B**, same list. Expect 30 students, all CS-2A.
  Juan (GBY-0001) is **not** there.
- [ ] **2.5 Faculty, student and program head see no student records.** Impersonate each of
  **Test Faculty**, **Juan Dela Cruz**, **Test Program Head**, open the same list. Expect an empty list
  (or "No records to display").
- [ ] **2.6 Counselor sees only referred students.** Impersonate **Test Counselor**, open the student
  list. Expect only students with a referral that has been **sent** to the counselor (none until test
  6.6). Open a student if one appears: the **AI consent** field must not be visible.
- [ ] **2.7 AI fields are read-only to advisers.** Impersonate **Test Adviser A**, open Juan's case
  (see 4.5). **AI summary**, **AI recommendations** and **AI status** cannot be edited.
- [ ] **2.8 Config is admin-only to edit.** As **Test Adviser A**, open
  `x_2252533_gabay_risk_rule.list`: rules are visible but not editable. Open
  `x_2252533_gabay_ai_prompt.list` and `x_2252533_gabay_ai_log.list`: expect empty lists (admin only).

## Phase 3: Seed data

- [ ] **3.1 Services.** As admin, open `x_2252533_gabay_support_svc.list`. Expect 10 active services
  (Peer Tutoring, Guidance and Counseling, Academic Advising, ...), each with **Counselor** = Test
  Counselor.
- [ ] **3.2 Students.** Open `x_2252533_gabay_student.list`. Expect 60 rows GBY-0001 to GBY-0060.
  Group by **Adviser**: 30 and 30.
- [ ] **3.3 Juan.** Open **GBY-0001**. User = Juan Dela Cruz, Adviser = Test Adviser A, Program = BS
  Information Technology, AI consent ticked.
- [ ] **3.4 Juan's decline is visible in raw data.** Open `x_2252533_gabay_attendance.list`, filter
  **Enrollment > Student > Student ID = GBY-0001**, sort by Class date. Expect mostly Present in
  October and more Absent in November. Repeat on `x_2252533_gabay_assessment.list`: later items have
  lower scores or Submitted = false.

## Phase 4: Risk engine

- [ ] **4.1 Rules.** Open `x_2252533_gabay_risk_rule.list`. Expect 4 active rules; Weights add up to
  100 (30 + 25 + 25 + 20).
- [ ] **4.2 Weekly history.** Open `x_2252533_gabay_risk_snapshot.list`, filter Student = GBY-0001,
  sort by Computed on. Expect 8 snapshots, one per week, score rising to 100, trend declining. Open the
  newest one: **Triggered rules** lists each rule with the actual value.
- [ ] **4.3 Jobs.** **System Definition > Scheduled Jobs**, search `GABAY`. "GABAY - Nightly risk
  scan" and "GABAY - AI queue worker" are both **active**.
- [ ] **4.4 Run risk scan now.** As **Test GABAY Admin** (or admin), open **GABAY > Open At-Risk
  Cases**. Click **Run risk scan now** in the list header **without selecting any rows**. Confirm the
  pop-up. Expect a message like "Risk scan done for 60 students ... Cases created: N" and the list
  reloads. Running it twice in a row creates **no** duplicate cases.
- [ ] **4.5 Default sort.** **GABAY > Open At-Risk Cases** lists **1 - Critical** first, then
  2 - High, 3 - Moderate; within a priority, higher Risk score first.
- [ ] **4.6 Case contents.** Open Juan's case. Expect Risk level High, Risk score 100, Priority
  1 - Critical, Assigned to Test Adviser A, Source Automatic scan, and a description listing his
  indicators and the triggered rules.
- [ ] **4.7 Button is admin-only.** Impersonate **Test Adviser A**, open the case list: **Run risk scan
  now** is not shown.

## Phase 5: AI summary and recommendations

- [ ] **5.1 Juan's AI summary.** As admin, open Juan's case. **AI status** = Generated. **AI summary**
  is 3-5 sentences citing his numbers (attendance, average score, missed submissions, trend) and calls
  him only "the student". **AI recommendations** lists 1-3 services, each from the Support Services
  list, with a one-line reason.
- [ ] **5.2 Label.** Juan's case **Work notes** include "AI-generated: review before use".
- [ ] **5.3 No-consent student gets the template.** Open the case of **GBY-0037** (no AI consent).
  AI status = Fallback (template); work note "Rule-based summary used (no AI): Student has not given AI
  consent."
- [ ] **5.4 AI Log.** Open `x_2252533_gabay_ai_log.list`. Open Juan's latest **case_summary** row:
  status success, model (for example gemini-3.6-flash), latency in ms. In **Redacted input** search for
  "Juan", "Dela Cruz" and "GBY-0001": none should appear (only a token like `C-3edfc093`).
- [ ] **5.5 Generate AI summary button.** As admin on any case, click **Generate AI summary**. Expect
  "AI summary generated" (or "Queued" if the per-minute limit was reached). Impersonate Test Adviser A:
  the button is not shown.
- [ ] **5.6 Settings.** Open `sys_properties.list`, search `x_2252533_gabay.gemini`. Expect 7
  properties; **api_key** shows only an encrypted value; **model** is a comma-separated list.

## Phase 6 step 1: Adviser decision and referral

Use **Juan's case** as **Test Adviser A** unless a step says otherwise.

- [ ] **6.1 Dismiss needs a reason.** Set **Adviser decision** = Dismissed, leave **Dismissal reason**
  empty, Save. Expect an error "A dismissal reason is required..." and the case does not change.
- [ ] **6.2 Confirm needs a service.** Set **Adviser decision** = Confirmed with **Selected service**
  empty, Save. Expect "Select an active support service before confirming the case."
- [ ] **6.3 Confirm.** Pick **Selected service** = Peer Tutoring, write an **Adviser comment** (you may
  include Juan's name on purpose), set **Adviser decision** = Confirmed, Save. Expect State = Work in
  Progress.
- [ ] **6.4 Referral is created.** Wait about a minute, open `x_2252533_gabay_referral.list`. Expect
  exactly **one** referral for Juan's case: Service Peer Tutoring, Assigned to Test Counselor, State
  Open, AI status Generated, **Final note** pre-filled, Sent to counselor on empty.
- [ ] **6.5 Draft hidden from counselor.** Impersonate **Test Counselor**, open the referral list.
  Juan's referral is **not** listed.
- [ ] **6.6 Send.** Back as **Test Adviser A**, open the referral, edit **Final note**, click **Send to
  counselor**. Expect "Referral sent to Test Counselor", Sent to counselor on filled, State Work in
  Progress.
- [ ] **6.7 Counselor sees it.** Impersonate **Test Counselor**: the referral is listed. Juan also
  appears in `x_2252533_gabay_student.list` (without the AI consent field).
- [ ] **6.8 Redaction in the AI Log.** As admin, open the AI Log row with Feature **Referral note
  draft** for Juan's case. In **Redacted input**, the adviser comment shows "the student" and
  "[student ID]" instead of the name or ID you typed.
- [ ] **6.9 Intervention follow-through.** As **Test Counselor**, open **GABAY > My Open Referrals**
  and select Juan's sent referral. Try setting **Outcome** to **Resolved** with **Resolution basis**
  blank and save. Expect an error and an open referral.
  1. Reopen the referral and record **First student contact** at or after **Sent to counselor on** and
     at or before now. Set **Next check-in** to tomorrow, then save. Open **GABAY > My Scheduled Check-ins**
     and confirm the referral, date, and assigned counselor are listed.
  2. Record **Support delivered on** between first contact and now. In **Support delivered**, enter
     `Reviewed practice problems and agreed on a study plan`. Choose **Support delivered** as the
     **Resolution basis**, set **Outcome** to **Resolved**, then save.
  3. Expect the referral to become **Closed Complete** and leave both counselor lists. As admin, open
     Juan's case. Check that the **Referrals** related list shows the outcome, counselor, first contact,
     and last scheduled check-in. Expect the case to be **Closed Complete** if no other referral is open.
  4. On a separate sent test referral, choose **Closed without delivering support** and **Resolved**.
     Verify that saving requires **Outcome notes**, then record the reason and save.
- [ ] **6.10 Acceptance metrics.** As adviser, record **Feedback on this summary** and save. As admin,
  check that the generated summary's AI Log entry shows that exact action and a feedback timestamp.
  **Used a suggested service** on the case is independent. Referral note feedback is on the draft's own AI Log entry.
- [ ] **6.11 No referral without confirmation.** As admin, try **New** on the referral list for a case
  with no decision. Expect "Referrals can only be created after the adviser confirms the case".
- [ ] **6.12 Flow is visible.** Open **Flow Designer** (navigator: Flow Designer), find **GABAY -
  Adviser decision: create referral** > **Executions**. Expect a completed run for test 6.3.
- [ ] **6.13 Reset Juan** for the next tester (see 0.4).

### Counselor follow-through and recovery

- [ ] As **Test Counselor**, open a sent fake referral. Click **Acknowledge referral** and verify the
  acknowledgment date. Save a future **Next check-in**. Change that date and confirm the previous value
  is visible in the referral's audited history. Complete the saved check-in and verify the time clears
  and a completion entry appears in **Activities**. Repeat after the scheduled time to test **Mark check-in missed**.
- [ ] Test check-in sharing as the fake student. A future check-in appears in **Your support plan** only
  after the counselor saves **Show next check-in to student**. The time is labeled Manila time.
  Check that a referral closed without support says **Closed**, and staff notes remain private.
- [ ] Let a fake open referral's check-in become due. Verify **My Due Check-ins** lists it. As admin,
  go to **System Definition → Scheduled Jobs**, open **GABAY - Remind counselors of due check-ins**, and
  select **Execute Now**. In **System Logs → Emails**, verify one check-in notice for the test counselor.
  Run the job again and verify a second notice is not created for that scheduled time.
- [ ] Close a fake at-risk case after resolving its referral. Run a scan with a later evidence date and
  unchanged source records. Confirm the new snapshot does not create a new case. Add new fake evidence
  that leaves the student eligible for review and confirm a new case can be opened.
- [ ] As a fake student or faculty user, submit a concern and have the adviser acknowledge it. Submit a
  second concern on the same case. Verify the first still shows **Reviewed** and the new one is pending.
- [ ] As **Test Faculty**, select an attendance CSV with one valid and one invalid line. Click
  **Preview validation**, inspect the rejected line, and verify no attendance rows changed. Click **Upload**
  and verify only the valid line was applied. Reupload it and confirm the record is not duplicated.
- [ ] For any synthetic batch shown as **Needs review**, open **GABAY → Upload Batches** as admin and
  inspect the batch's import set and System Logs. Confirm its worker has stopped. Open
  `/sp?id=x_2252533_gabay_upload` as **Test GABAY Admin**, click **Close interrupted upload**, and confirm.
  Verify the batch says **Failed**, shows a finish time, and preserves existing class records. Upload
  the original or corrected file as a new batch. Confirm matching source rows were not duplicated.
- [ ] As **Test GABAY Admin**, run **GABAY - Nightly program stats** through Scheduled Jobs, then open
  **GABAY → Program Stats**. Check the refresh time, documented support, first-contact time, and due
  check-in counts for the fake program. Verify those fields remain blank on historical backfill rows.
- [ ] Once today's Program Stats snapshot is current, record its **Computed on** time and execute the
  job again. The time and totals should stay the same. **System Logs → All** should show that the day's
  published snapshot is already available. If a job stops unexpectedly leaving a lock, a system admin
  should first confirm it stopped, then open `x_2252533_gabay_program_stat_run.list` and remove the
  stale publication lock before retrying a day that has not published yet.

### Records and files changed in this hardening phase

| Files | ServiceNow records and purpose |
| --- | --- |
| `src/server/risk/RiskScoringEngine.server.js` | Risk Scoring Engine now shows coverage across enrolled classes and suppresses a repeat case after successful closure when the evidence matches. |
| `src/fluent/tables/referral.now.ts`, `src/fluent/security/acl-case-process.now.ts` | Referral form and three fields for counselor acknowledgment, student sharing, and the reminder claim. Three field-write rules protect those fields. |
| `src/fluent/lifecycle/lifecycle.now.ts`, `src/server/lifecycle/GabayLifecycle.server.js` | Acknowledge, Complete check-in, and Mark check-in missed actions. The existing concern acknowledgment action retains the timestamp through which submissions were reviewed. The lifecycle script validates shared dates and records counselor actions. |
| `src/fluent/lifecycle/followup-sla-notify.now.ts`, `src/fluent/navigation/menu.now.ts` | One scheduled check-in reminder job, one event, one counselor notification, and two navigation modules for due check-ins and awaiting first contact. |
| `src/fluent/tables/at_risk_case.now.ts`, `src/server/portal/GabayPortal.server.js`, `src/fluent/portal/my-concerns/server.js`, `src/fluent/portal/support-plan/{server.js,template.html}` | Case acknowledgment field label, intake script, and student and faculty widget records. Widgets show the person's own submission status and a future check-in when the counselor chooses to share it. |
| `src/fluent/tables/upload.now.ts`, `src/server/upload/GabayUpload.server.js`, `src/fluent/portal/upload/{client.js,server.js,template.html}` | Upload Batch validation preview field and form layout, upload processor, and upload widget. A preview records line errors without writing source rows, and a stalled claim shows **Needs review**. |
| `src/fluent/tables/program_stat.now.ts`, `src/server/stats/ProgramStats.server.js` | Five aggregate referral fields, updated Program Stats form and list, and reporting publish logic. |
| `src/server/ai/GabayAI.server.js`, `src/fluent/generated/keys.ts` | Referral evidence validation in the AI script include, and generated identifiers for the Fluent records and layout changes. |
| `README.md`, `docs/qa-checklist.md`, `tests/gabay-workflow.test.cjs`, `tests/gabay-portal.spec.ts` | Setup, manual checks, regressions, and authenticated portal checks replacing the Playwright starter examples. |

### Reporting and upload recovery follow-up

| Files | ServiceNow records and purpose |
| --- | --- |
| `src/server/stats/ProgramStats.server.js`, `src/fluent/tables/program_stat.now.ts` | Program Stats script now protects each published daily snapshot. A new Program Stats Run table and unique lock field serialize publication. |
| `src/server/upload/GabayUpload.server.js`, `src/fluent/portal/upload/{server.js,client.js,template.html}` | Upload script, worker checks, and Upload class records widget add administrator review and closure of interrupted batches. |
| `src/fluent/generated/keys.ts`, `tests/gabay-workflow.test.cjs`, `docs/qa-checklist.md` | Generated ServiceNow record keys, regressions for published reports and admin access, and QA instructions. |

### Check-in timeline, adviser queue, and evidence coverage

1. As **Test Adviser A**, send a fake student's referral and open **GABAY → Referrals Awaiting First Contact**.
   Check the sent time, elapsed wait, counselor, and **Sent** status. With two referrals, the older one
   should appear first. Verify **Test Adviser B** cannot see Adviser A's referral in the queue.
2. As **Test Counselor**, open the sent referral. Acknowledge it, schedule a future check-in, save a new
   date, and select **Complete check-in**. In **Check-in Timeline**, verify **Scheduled**, **Rescheduled**,
   and **Completed**, along with the recorded times and actor. On another fake referral, check **Missed**
   after the time has passed or clear the scheduled date to verify a **Cancelled** entry. History starts
   with changes made after this update.
3. Record **First student contact**, save, and reload the adviser's queue. Confirm the referral leaves it.
   Verify a student signing in to **Your support plan** sees only the student-facing information, including
   the future date if it was shared.
4. Prepare a fake student with two enrolled classes and upload attendance or due assessments for only one
   class. As admin, run **GABAY → Open At-Risk Cases → Run risk scan now**. As the student's adviser,
   open their case and latest snapshot. **Evidence by enrolled class** shows the supplied counts and latest
   dates for one class and the missing evidence for the other. The case must already exist or qualify for
   review. A fresh snapshot is available even when the student has no new case.

| Files | Records and purpose |
| --- | --- |
| `src/fluent/tables/referral.now.ts`, `src/fluent/lifecycle/lifecycle.now.ts`, `src/server/lifecycle/GabayLifecycle.server.js`, `src/fluent/security/acl-case-process.now.ts` | Check-in Timeline table and referral related list, referral result field, timeline business rule, action handling, role access, and protection for the case evidence field. |
| `src/fluent/security/query-rules.now.ts`, `src/server/security/query-filters.ts` | Timeline list and count filtering for each role. |
| `src/fluent/navigation/menu.now.ts`, `src/fluent/portal/portal.now.ts`, `src/fluent/portal/referral-queue/{server.js,template.html}` | Updated adviser navigation module, new portal page, widget, placement, and live wait calculation for referrals awaiting contact. |
| `src/server/risk/RiskScoringEngine.server.js`, `src/fluent/tables/{at_risk_case,risk_snapshot}.now.ts` | One coverage field on each case and snapshot and a scan that fills it from usable evidence by class. |
| `src/fluent/generated/keys.ts`, `tests/gabay-workflow.test.cjs`, `docs/qa-checklist.md` | Generated record identifiers, regression tests, and this QA inventory. |

## Phase 6 step 2: Follow-up, SLA and notifications

Outgoing email is **off** on the PDI, so nothing is really sent. Every notification still appears in
**System Logs > Emails** (`sys_email.list`) with state "send-ready". Emails never contain a student name
or ID, only the record number and a link.

- [ ] **6.14 Settings and records.** As admin: `sys_properties.list`, search
  `x_2252533_gabay.followup_minutes`, expect 10080 (7 days). **System Notification > Email >
  Notifications**, search `GABAY -`: expect 5 active notifications. **Service Level Management > SLA
  Definitions**: "GABAY - Adviser review: 3 business days", schedule 8-5 weekdays excluding holidays.
  **User Administration > Groups > GABAY Program Heads**: member Test Program Head.
- [ ] **6.15 Demo timing.** Set `x_2252533_gabay.followup_minutes` = **2** for the demo. The property is
  not shipped with the app (created once by `scripts/create-followup-property.js`), so a redeploy keeps
  your value. Set it back to 10080 after the demo.
- [ ] **6.16 Case ready email.** After a risk scan creates a case and its AI status becomes Generated or
  Fallback, the email log has "GABAY: case GCS... is ready for your review" to the assigned adviser.
- [ ] **6.17 Referral sent email.** After test 6.6 (Send to counselor): "GABAY: new referral GRF... for
  Peer Tutoring" to Test Counselor. The referral's **Follow-up due** is filled (now + followup_minutes).
- [ ] **6.18 Follow-up reminder.** With followup_minutes = 2, leave the sent referral open for about 3
  minutes. Expect "GABAY reminder: referral GRF... has no final outcome yet" to Test Counselor, and
  **Follow-up due** moves forward. It repeats every 2 minutes while the referral is open.
- [ ] **6.19 Outcome email and flow end.** Set the referral **Outcome** = Resolved (test 6.9). Expect
  "GABAY: referral GRF... outcome is Resolved" to the adviser. Within one follow-up period, Flow
  Designer > **GABAY - Referral follow-up** > Executions shows the run as Completed and no more reminders
  arrive.
- [ ] **6.20 SLA attaches.** Open any open, undecided case > **Task SLAs** related list: "GABAY -
  Adviser review: 3 business days" is In progress. (Older cases get it on their next save.) Record an
  Adviser decision: the SLA stops (Completed).
- [ ] **6.21 Escalation.** Run `node scripts/demo-breach-sla.mjs --student GBY-0038 --preview`, then
  without `--preview`. Within a minute the email log has "GABAY escalation: case GCS... not reviewed
  within 3 business days" to the GABAY Program Heads group, showing program and adviser name only.

## Phase 7a: Program stats (counts only)

- [ ] **7.1 Job.** As admin, **System Definition > Scheduled Jobs**, search `GABAY`: "GABAY - Nightly
  program stats" is **active**, daily at 03:00 Asia/Manila. To run it now: open it > **Execute Now**.
- [ ] **7.2 Rows.** Open **GABAY > Program Stats**. Expect one row per program for today (BS Information
  Technology and BS Computer Science), Active students 30 each. Risk high + medium + low + not scored =
  Active students. Running the job again the same day updates the rows: still one row per program.
- [ ] **7.3 No personal data.** Open a Program Stats row. Only a program name, dates and numbers: no
  student, case, referral, name or ID field anywhere on the form or in the list's column picker.
- [ ] **7.4 Program head reads stats only.** Impersonate **Test Program Head**. The **GABAY** menu shows
  only **Program Stats**; the rows are visible and read-only (no New button, fields not editable).
  Open `x_2252533_gabay_student.list`, `x_2252533_gabay_at_risk_case.list`,
  `x_2252533_gabay_referral.list` and `x_2252533_gabay_risk_snapshot.list`: all empty.
- [ ] **7.5 Advisers cannot read stats.** Impersonate **Test Adviser A**: no Program Stats module, and
  `x_2252533_gabay_program_stat.list` is empty.
- [ ] **7.6 Follow-up setting survives a deploy.** Set `x_2252533_gabay.followup_minutes` = 2, redeploy
  the app, check it is still 2. Set it back to 10080.

<!-- Phase 7b to 7d tests are added as those parts are built (see docs/phase7-plan.md). -->

## Phase 8: Uploads are the only student data

The audit rollout supersedes the initial upload checks below where they describe creating student
accounts from a roster, claiming a section on first upload, accepting assessments by title, or returning
Complete for a batch with rejected rows. Use the current audit walkthrough at the end of this file.

Status: built and deployed 2026-11-29. **Verified by script** on the test term "TEST upload"
(`scripts/run-upload.mjs`, same GabayUpload code as the portal): 8.3, 8.4, 8.5 (wording for a known
student: "GBY-0031 is not on the roster for CS 211 CS-2A ..."), 8.6, 8.7, 8.8 (with an .xlsx file using
real Excel date cells), the background event path (UPB0001014), instructors = uploader, submitted_on
stored as UTC (21:47 Manila = 13:47 UTC). Portal UI checks (8.1, 8.2, 8.11) and 8.9, 8.10, 8.12, 8.13 are
still to do. Design: docs/upload-plan.md. Sample files:
`docs/samples/` (60 fake students, made by `node scripts/make-samples.mjs`). Test Faculty owns IT-2A,
**Test Faculty B** (`gabay.faculty.b`) owns CS-2A.

- [ ] **8.1 Page access.** Impersonate **Test Faculty**, open **All → GABAY → Upload Class Records**. Expect the page
  "Upload class records" with three template buttons, the upload form and "Your uploads". Impersonate
  **Juan Dela Cruz** and **Test Adviser A**: the page is not available to them.
- [ ] **8.2 Templates.** As Test Faculty, click each template button. Each downloads an .xlsx with a
  **Template** sheet (column names + one EXAMPLE-001 row) and an **Instructions** sheet.
- [ ] **8.3 Example row is rejected.** Upload the roster template unchanged. Expect Status Complete, 1 line,
  1 rejected: "This is the template's example row (EXAMPLE-001). Delete it from your file."
- [ ] **8.4 Roster upload.** As Test Faculty, Template = Class roster, upload `docs/samples/roster-it-2a.csv`.
  The batch shows **Processing**, then **Complete** by itself: 134 lines, 0 rejected, students 30.
- [ ] **8.5 Attendance before roster is refused.** As **Test Faculty B**, upload `attendance-cs-2a.csv`
  before its roster. Every line is rejected: "Student GBY-0031 is not on any uploaded roster. Upload the class
  roster first." (Then upload `roster-cs-2a.csv`, `attendance-cs-2a.csv`, `assessments-cs-2a.csv` as Faculty B.)
- [ ] **8.6 Bad rows.** As Test Faculty, Template = Assessments, upload `docs/samples/bad-rows.csv`. Expect
  3 rejected, with **Show rejected lines**: line 2 "Student GBY-9999 is not on any uploaded roster...",
  line 3 "Score 25 is more than the max score 20.", line 4 "CS 211 CS-2A belongs to another instructor...".
  Nothing else changed (0 created, 0 updated).
- [ ] **8.7 Re-upload does not duplicate.** Upload `roster-it-2a.csv` again. Expect 0 created, 0 updated,
  134 unchanged, students 0 created. The enrollment count for IT-2A stays the same.
- [ ] **8.8 Re-upload updates.** Change one status in an attendance file (e.g. present to excused), upload it.
  Expect exactly 1 updated; that record shows the new status.
- [ ] **8.9 Blank AI consent = no consent.** Upload a roster line with ai_consent blank for a new student.
  The Student record has **AI consent** unticked.
- [ ] **8.10 Users.** Open `sys_user.list`, user name starts with `gby.student.`: 59 users, each with the
  GABAY student role, no password. Juan's student record uses the existing `gabay.student.juan` account.
- [ ] **8.11 Admin view.** As **Test GABAY Admin**, **GABAY > Upload Batches** lists every upload with totals;
  a batch form shows the Import set and "Loaded with". Faculty see only their own uploads on the portal.
- [ ] **8.12 Rebuild risk history.** As admin, **GABAY > Open At-Risk Cases** > **Rebuild risk history** (list
  header). Expect a message with 8 weekly snapshots per student (Fridays Oct 9 to Nov 27 for the sample
  data). `x_2252533_gabay_risk_snapshot.list` for GBY-0001 shows those 8 Fridays. No case is created.
- [ ] **8.13 Same cases as the seed.** Run risk scan now. Expect the same 25 students with open cases as
  before the wipe (`node scripts/score-snapshot.mjs --as-of 2026-11-28 --compare docs/samples/before-wipe.txt`).

## Workflow reliability checks

- [ ] **Evidence required.** Use a fake student with only a roster. After a scan, the newest snapshot shows
  **Insufficient evidence**, no risk score, and the student counts as **Not scored yet** in Program Stats.
  A new risk case is not created. Add two non-excused meetings and one usable due assessment, then rescan.
- [ ] **Evidence version.** Update a fake student's attendance so the percentage changes within the same risk
  band. Rescan and check **Latest scan evidence** updates while **Description** preserves the original intake.
  Check that the old summary loses its evidence date while pending and the date returns on regeneration.
- [ ] **Missed appointment.** Send a fake referral, then as counselor record **No show**. As the adviser,
  refresh the case, choose a support service, enter a **Follow-up or closure reason**, and click **Refer again**.
  Check that the new draft links to the first referral and the first outcome stays **No show**. Refresh the
  case and confirm **Refer again** is unavailable while the new referral is active. On a separate fake case
  with a declined referral, use **Close after follow-up** and check the reason and closed state.
- [ ] **Send without AI.** With a fake referral still **Pending**, enter **Final note** and click **Send to
  counselor**. Check the status is **Manual note sent**, the follow-up date is set, and the counselor sees
  the adviser’s exact note. The AI queue should leave the sent referral alone.
- [ ] **Processing status.** As GABAY admin, run a scan and click **Processing status** on the cases list.
  Confirm it shows the last attempt, the last successful scan, and the oldest queued case and referral work.

## Repository audit walkthrough

Use the existing fake records. `scripts/prepare-audit-demo.js` approves the ten sample teaching assignments
and assigns stable IDs to legacy assessments linked to the known fake students. For other data, a GABAY
admin must approve classes and reconcile legacy IDs from the source gradebook. Do not derive those IDs
from current titles unless the source confirms that mapping.

- [ ] **Registrar control.** As an admin, create or select a fake Student tied to an approved user account.
  Check AI consent defaults off. Assign the student an adviser on the Student record. In **GABAY > Teaching
  Assignments**, approve the demo term, course, section and instructor. As that instructor, upload a roster.
  Verify it changes enrollments only, leaves consent and the adviser intact, and rejects unknown students
  and another instructor’s section. Open **Upload Batches** and check created + updated + unchanged + rejected
  equals lines read, with **Complete with errors** when any row is rejected.
- [ ] **Stable assessment identity.** Upload an assessment with a stable `assessment_id`, then rename it
  in the file and upload again. Verify the existing assessment is updated. Try a second assessment with
  the original title and a different ID. Verify both assessments are present.
- [ ] **Freshness and history.** Use fake attendance and an assessment older than 21 days. On scanning, the
  snapshot should show **Stale evidence**, blank score, and **Unknown** trend. With recent attendance below
  the configured threshold but no usable assessment, expect an attendance review case without a numeric
  score. Rebuild across a synthetic late submission and check the day before submission counts it as missed.
  Verify snapshots used as case evidence remain unchanged by the rebuild.
- [ ] **Intake.** Have an admin add a fake admin to **GABAY Intake**. Submit a request for a fake student
  without an adviser. Verify **GABAY > Unassigned intake** lists it and the email log records the notice.
  Attach a second concern on an existing case, verify the note and alert, and acknowledge it as the adviser.
  Verify a former instructor cannot open a new concern for the student unless assigned for the active term.
- [ ] **Referral recovery.** On a confirmed fake case with no draft, use **Create missing referral**. Confirm
  the case shows **Draft created** and there is exactly one initial referral after refreshing. Verify sending
  checks that the assignee is an active GABAY counselor. Try clearing a saved outcome and confirm it is blocked.
  As an admin, record a correction reason before changing a final outcome to an allowed final value.
- [ ] **AI processing and privacy.** Generate an AI referral draft from a fake case that has adviser comments.
  Confirm the **AI Log** shows only structured referral inputs. Verify displayed case figures match the linked
  snapshot. In **Processing status**, a queued item’s age should remain unchanged by unrelated edits. Check
  the model reservation records during a busy run and compare request spacing with your AI Studio quota.
- [ ] **Term reporting.** Set `x_2252533_gabay.active_term` to a registered fake term and upload a matching
  roster. Run the scan and Program Stats, then verify both use that term. Change a fake student’s program
  and verify previously opened cases and referrals still report the program captured when opened.
- [ ] **Retention.** In **System Properties**, enter approved positive day counts for
  `x_2252533_gabay.retention.upload_days` and `x_2252533_gabay.retention.ai_detail_days` before enabling
  content expiration. Both are inactive when unset. Run **GABAY - Apply content retention** on approved
  fake data and verify expired upload attachments and row details are removed, AI payloads and output are
  cleared, and batch totals and AI audit metadata remain. Platform logs and backups have separate policies.

### Audit rollout file and record inventory

- **Uploads and teaching assignments.** Adds Teaching Assignment, its access rules and menu. Updates
  Enrollment, Attendance and Assessment identity keys, Upload Batch status, import maps, staging fields,
  and the upload widget. Files: `src/fluent/tables/{teaching_assignment,enrollment,attendance,assessment,upload}.now.ts`,
  `src/fluent/upload/upload.now.ts`, `src/server/upload/GabayUpload.server.js`, and
  `src/fluent/portal/upload/{client.js,server.js,template.html}`.
- **Templates and fake data.** Updates `scripts/make-samples.mjs`, `scripts/make-templates.mjs`,
  `src/server/upload/GabayTemplates.server.js`, and `docs/templates/gabay-{roster,attendance,assessments}-template.xlsx`.
  Changes `docs/samples/{roster-cs-2a,roster-it-2a,assessments-cs-2a,assessments-it-2a,bad-rows}.csv`.
  `scripts/prepare-audit-demo.js` adds the demo teaching assignments and intake group membership,
  and adds assessment identifiers and reporting labels to the existing fake records.
- **Scoring and reporting.** Updates Risk Snapshot, Program Stats, the risk scan and status scripts,
  and the Program Overview dashboard. Files: `src/fluent/tables/{risk_snapshot,program_stat}.now.ts`,
  `src/fluent/risk/risk-engine.now.ts`, `src/fluent/dashboards/dashboards.now.ts`,
  `src/server/risk/RiskScoringEngine.server.js`, and `src/server/stats/ProgramStats.server.js`.
- **Intake and referrals.** Adds GABAY Intake, Unassigned intake, concern notifications, case intake
  and referral creation rules, and the acknowledge and missing-referral actions. Updates case and
  referral fields, outcome validation, and faculty access. Files: `src/fluent/tables/{at_risk_case,referral}.now.ts`,
  `src/fluent/lifecycle/{lifecycle,followup-sla-notify}.now.ts`, `src/fluent/navigation/menu.now.ts`,
  `src/fluent/security/{acl-case-process,acl-portal}.now.ts`, `src/server/security/query-filters.ts`,
  `src/fluent/portal/producers/{faculty-concern,self-referral}.js`, `src/server/portal/GabayPortal.server.js`,
  and `src/server/lifecycle/GabayLifecycle.server.js`.
- **AI and retention.** Adds AI Request Reservation with an admin read rule, changes how summaries and
  drafts are generated, and adds the retention script include and scheduled job. Files:
  `src/fluent/tables/{ai_request,ai_log}.now.ts`, `src/server/ai/GabayAI.server.js`,
  `src/fluent/lifecycle/retention.now.ts`, and `src/server/maintenance/GabayRetention.server.js`.
- **Verification and generated metadata.** Updates `tests/gabay-workflow.test.cjs`, adds
  `scripts/verify-audit-rollout.js`, updates this checklist, and refreshes `src/fluent/generated/keys.ts`.
