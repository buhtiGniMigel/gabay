# GABAY presentation QA runbook

**Release under test** `74551be` on `phase8-upload-only` · **Capstone** Use Case 63, Group G7

Use this runbook in the GABAY [ServiceNow development instance](https://dev392788.service-now.com). Test with synthetic records only. The presentation gate is one complete, signed-in walkthrough by the team, including an adviser access check and a referral sent without waiting for AI.

## 1. Get the Team Ready

1. **Pick an operator and a recorder.** The operator switches roles and performs the steps. The recorder writes down the outcome, fake record number, and evidence. If teammates test in parallel, use separate browser sessions and different fake students or records.
2. **Confirm the deployment and active term.** The owner checks that the development instance has the release above. In **System Definition → Scheduled Jobs**, find the GABAY risk scan, AI queue worker, check-in reminder, and program stats jobs. In **Flow Designer**, verify the adviser decision and referral follow-up flows are active. Confirm the active term and the approved teaching assignments before uploading.
3. **Open the fake accounts.** From the system admin profile menu, choose **Impersonate User** and search by display name or username. Choose **End Impersonation** before switching to the next role. Use one assigned role per access test. The seeded accounts are intended for impersonation.
4. **Check demo prerequisites.** In **GABAY → Open At-Risk Cases**, verify the admin can see **Run risk scan now** and **Processing status**. Confirm an active support service has an active GABAY counselor. Check that outbound email is disabled for the demo. Use **System Logs → Emails** to verify notices inside the instance.
5. **Reserve different fixtures for different outcomes.** Use the main demo student for the successful referral. Use other fake records for dismissal, no-show, declined, and closed without support. Keep each administrative recovery test on a disposable fixture.

| Role | Test account | Where they start |
| --- | --- | --- |
| System administrator | Project owner's approved PDI account | Impersonation, Scheduled Jobs, Flow Designer, System Logs |
| GABAY admin | Test GABAY Admin, `gabay.admin` | Open At-Risk Cases, Teaching Assignments, Upload Batches, Unassigned intake |
| Adviser A | Test Adviser A, `gabay.adviser.a` | Open At-Risk Cases, Referrals Awaiting First Contact, My Caseload Dashboard |
| Adviser B | Test Adviser B, `gabay.adviser.b` | Same adviser views for their own students |
| Counselor | Test Counselor, `gabay.counselor` | My Open Referrals, My Scheduled Check-ins, My Due Check-ins |
| Faculty A and B | Test Faculty, `gabay.faculty` and Test Faculty B, `gabay.faculty.b` | **All → GABAY → Upload Class Records**, or the **Upload class records** button on **Raise a concern** |
| Student | Juan Dela Cruz, `gabay.student.juan`, or a separate registered fake student | Your support plan and Ask for support |
| Program chair | Test Program Head, `gabay.program.head` | Program Overview Dashboard and Program Stats |

**Portal quick links.** Open the path on the development instance after switching roles.

| Page | Path |
| --- | --- |
| Your support plan | `/sp?id=x_2252533_gabay_support_plan` |
| Ask for support | `/sp?id=x_2252533_gabay_ask_support` |
| Raise a concern | `/sp?id=x_2252533_gabay_raise_concern` |
| Upload class records | `/sp?id=x_2252533_gabay_upload` |
| Referrals Awaiting First Contact | `/sp?id=x_2252533_gabay_referral_queue` |

**Case, referral, and batch IDs.** Note the student identifier, `GCS` case number, `GRF` referral number, and `UPB` upload number as you go. To reach a table from the navigator, enter the full name followed by `.list`, such as `x_2252533_gabay_referral.list`. Prefer the GABAY menu where a module exists.

### Prepare the Main Demo Student

1. As admin, open `x_2252533_gabay_student.list`. Find `GBY-0001`, confirm it is synthetic, and check the linked user and adviser. Use the existing student if the data is current and the case can be demonstrated from the beginning. Otherwise, reserve a separate synthetic student and record the account to impersonate.
2. Check the latest attendance and due assessment dates in the active term. The risk engine marks evidence stale when either source is older than 21 days. The repository sample dates are historical fixtures. Refresh a disposable demo student's data if the dates have aged out.
3. To make a clean example, register a synthetic student with an existing fake user, assign Test Adviser A, and approve two teaching assignments for Test Faculty in the active term. Upload both enrollments. Add two recent non-excused absences, one recently due graded assessment at 40%, and two recently due unsubmitted assessments in the first class. Leave the second class with roster only. Use the downloaded templates, stable assessment IDs, and dates relative to the test day. With the seeded rules, no other evidence, and no trend points, this fixture scores **75**. Recalculate if the admin changed rule weights.
4. Record the original consent setting for the demo student. Use a separate unconsented fake student for fallback checks where possible. Leave the project owner's encrypted Gemini key in place.

### Teacher Templates and Independent AI Checks

1. Impersonate **Test Faculty**. In the ServiceNow header, open **All**, search for **GABAY**, then choose **Upload Class Records**. Expect the **Upload class records** page with template download buttons, **Preview validation**, **Upload**, and **Your uploads**.
2. On the upload page, follow **Raise a concern**. Use **Upload class records** on that page to return. Repeat as **Test Faculty B**. As the fake student, verify their support plan does not show the upload link and the upload page cannot be used to submit files.
3. Download the official [Class roster](templates/gabay-roster-template.xlsx), [Attendance](templates/gabay-attendance-template.xlsx), and [Assessments](templates/gabay-assessments-template.xlsx) workbooks. Each QA tester should reserve a separate synthetic fixture. Use the [QA AI test pack](qa-ai-test-pack.md) for upload order, fixture creation, prompts by role, and a known-answer snapshot.

| Upload navigation change | Files and ServiceNow records |
| --- | --- |
| Show teachers where to upload | `src/fluent/navigation/menu.now.ts` updates the GABAY menu and adds the **Upload Class Records** module for faculty and GABAY admins. |
| Link both faculty pages | `src/fluent/portal/portal.now.ts` updates the shared page-intro widget options and the **Raise a concern** and **Upload class records** intro instances. `src/fluent/portal/page-intro/template.html` renders the configured action link. |
| Document and verify the routes | `src/fluent/generated/keys.ts` records the new module ID. `tests/gabay-portal.spec.ts` exercises the faculty links and checks student link visibility. This runbook, `docs/qa-checklist.md`, and `docs/qa-ai-test-pack.md` give the manual paths. |

## 2. Presentation Gate

Run these steps in order. Record **Pass**, **Fail**, or **Blocked** for each. A skipped automation test does not replace a signed-in role check.

### DEMO-01 — Detect and Explain a Case

1. Impersonate **Test GABAY Admin**. Open **GABAY → Open At-Risk Cases** and select **Run risk scan now**. Use **Processing status** to check that the scan finished. Search for the reserved fake student.
2. Open the case and record its `GCS` number. Open **Latest snapshot**. Compare the score, risk level, evidence date, triggered rules, and **Evidence by enrolled class**. For the fresh two-class fixture, one class shows records used and the other shows missing evidence.
3. Run the scan again with unchanged data and refresh the list. Expect a single active case for the student and term. Confirm the case still points to the current evidence.

**Pass when** the presenter can explain why the case qualified using the visible evidence and active rules.

### DEMO-02 — Review and Send a Referral

1. Impersonate **Test Adviser A** and open the case by `GCS` number. Check **Latest scan evidence** first. If the AI summary is ready, compare a figure to the snapshot and review any suggested service. If it is pending, proceed with a short human-written note.
2. Choose an active **Selected service**, such as **Peer Tutoring** if configured. Set **Adviser decision** to **Confirmed** and save. Refresh the **Referrals** related list after the decision flow runs. Expect one draft. If the case explicitly reports missing creation, use **Create missing referral** and verify there is only one draft.
3. Check **Sent to counselor on** is blank. As **Test Counselor**, verify the draft is absent from **My Open Referrals**. Switch back to Adviser A, review or write **Final note**, and click **Send to counselor**.
4. As Adviser A, open **Referrals Awaiting First Contact**. Expect the sent referral, counselor, send time, and elapsed wait. As Adviser B, use the same module and confirm Adviser A's referral is absent.

**Pass when** the draft stays private until send, the exact final note reaches the counselor, and the adviser queue respects case ownership.

### DEMO-03 — Record a Counselor Check-in and First Contact

1. As **Test Counselor**, open **My Open Referrals** and select the sent `GRF`. Click **Acknowledge referral** and confirm the timestamp. As Adviser A, verify the queue says **Acknowledged** while first contact is blank.
2. Return as counselor. Save a future **Next check-in** with **Show next check-in to student** off. Verify it appears under **My Scheduled Check-ins**. Change the date, turn sharing on, and save again.
3. As the fake student, open **Your support plan** and confirm the future check-in shows the new date with a Manila time label. Check the page keeps risk scores, AI text, and staff notes private.
4. As counselor, use **Complete check-in**. Confirm **Scheduled**, **Rescheduled**, and **Completed** in **Check-in Timeline**. Record **First student contact** at or after the referral send time and at or before now. Save, then reload the adviser queue. Expect the referral to leave the queue.

**Pass when** the timeline preserves the old and new times and the student sees the shared date during the active check-in.

### DEMO-04 — Resolve, Verify Student View, and Show Reporting

1. As counselor, try saving **Outcome = Resolved** with **Resolution basis** blank. Expect a validation message and the referral to stay open. Reload the saved record before continuing.
2. Fill **Support delivered on** with a time at or after **First student contact** and at or before now. Enter a short description in **Support delivered**. Select **Resolution basis = Support delivered** and **Outcome = Resolved**, then save.
3. Expect **Closed Complete**. On the related case, expect **Closed Complete** if it has no other active referral. As the student, open **Earlier support** and verify the completed status.
4. As **Test Program Head**, open **Program Overview Dashboard** and **Program Stats**. Show aggregate counts and the refresh date. A daily snapshot already published today can predate the demo referral. Use the referral itself to prove the live outcome and the dashboard to illustrate reporting. Confirm the program chair cannot open individual cases from the normal interface.

**Pass when** the referral records what was delivered, the student sees the appropriate label, and program reporting stays aggregate.

### DEMO-05 — Rehearse AI Fallback

1. As admin, prepare a separate synthetic case whose student has **AI consent** off. Use **Generate AI summary** if available for the case. Refresh the form and verify **Fallback** and a rule-based summary.
2. As the assigned adviser, confirm the case, choose an active service, and write **Final note** if the referral draft is pending or unavailable. Send the referral and confirm the counselor receives the saved note.
3. As admin, open `x_2252533_gabay_ai_log.list`. Check the matching fallback row and confirm the model input contains no raw student identifiers or adviser comments. If the adviser sent while the draft was pending, verify **Manual note sent** on the referral itself. That action can happen before an AI draft log exists.

**Pass when** the adviser can deliver a valid referral without depending on a live Gemini response.

## 3. Full Scenario Coverage

Run these after the presentation gate. Use a separate record where a scenario changes an outcome or affects the evidence. Record the observed result for each ID.

### A. Roles and Visibility

| ID | Steps | Expected result |
| --- | --- | --- |
| A01 | As Adviser A, open their fake case and snapshot. Switch to Adviser B. Search for the same case and snapshot in the ordinary lists. | Adviser A sees their own records. Adviser B sees only their own caseload. |
| A02 | As Counselor, compare an unsent draft, a sent referral assigned to them, and a referral assigned to a different fake counselor if one exists. | Only the assigned, sent referral appears. If there is no second counselor, mark that comparison blocked and record why. |
| A03 | As Adviser A, create two fake **Case Notes** on a case with a sent referral. Set one to **Adviser only** and one to **Shared with counselor**. As Counselor, inspect the Case Note list. | The counselor sees the shared note related to their referral. The adviser-only note stays private. |
| A04 | As the student, open their support plan. As faculty, open the concerns and upload pages. As program chair, open their two reporting modules. | Each role sees their own allowed views. Support and concern views omit internal risk, model, and adviser details. The program chair sees aggregates. |
| A05 | As Adviser A, inspect the AI summary and configuration forms available to that role. As Counselor, inspect the assignment and intervention fields on a sent referral. | Adviser AI text fields stay read-only. Counselor can record follow-through. Admin-owned configuration and adviser-controlled handoff fields remain protected. |
| A06 | As Adviser A, Program Head, and GABAY Admin in turn, compare **My Caseload Dashboard**, **Program Overview Dashboard**, and **AI Governance Dashboard**. | Adviser gets their caseload, program head gets aggregate program data, and admin gets AI governance. Check the actual visible dashboards as each role. |

### B. Upload, Validation, and Recovery

Use downloaded templates and a disposable fake class. Faculty should use the active term. An admin owns identity, adviser assignment, and AI consent on the Student record.

| ID | Steps | Expected result |
| --- | --- | --- |
| B01 | As Faculty A, open **All → GABAY → Upload Class Records**. Verify the return link to **Raise a concern** and the **Upload class records** link back. Download Class roster, Attendance, and Assessments. Check the headers and example row. Use one CSV and one XLSX in the rest of QA. | Both routes open the same upload page. Templates open and the matching file format and headers validate. |
| B02 | Upload an approved class roster with an existing fake student and one unknown fake ID. Check **Your uploads → Show rejected lines** and then the enrollment list as admin. | Approved enrollment exists. Unknown student is rejected. Student record, adviser, and consent are untouched. |
| B03 | As Faculty B, use an unassigned section in a preview. As Faculty A, submit attendance for an approved class before adding that student to its roster. | Another instructor's section or an unapproved assignment is rejected. Attendance without the matching enrollment is rejected. |
| B04 | Add one valid attendance row and one invalid status row. Click **Preview validation**. Inspect the line errors, then check target Attendance rows as admin. Click **Upload** with the same file. | Preview saves validation results and zero target rows. Upload accepts the good line and lists the rejected line. |
| B05 | Upload the same valid attendance file again. Change one status on the same student, course, section, and date, then upload again. | First replay is unchanged. The correction updates the existing row without duplication. Totals reconcile with source rows. |
| B06 | Upload an assessment. Rename its title while retaining the same `assessment_id` and upload again. Then use a new `assessment_id` with the same title. | Same ID updates the original assessment. A different ID creates a separate record. |
| B07 | Preview a fake file with a missing required column, a future attendance date, and duplicate attendance keys in separate attempts. Preview assessment rows with a score above maximum, a submitted row without a submission timestamp, and an unsubmitted row with a nonzero score. | File-level errors and row-level errors are visible. Invalid rows produce no target changes. |
| B08 | Try an unsupported file or a file over 5 MB using a disposable local file. After a normal batch finishes, compare **Lines read** with created, updated, unchanged, and rejected totals. | File type and size checks give clear feedback. Finished batch totals reconcile. |
| B09 | Compare **Your uploads** as each faculty user and **GABAY → Upload Batches** as admin. Open one batch with a rejected row. | Faculty see their own batches and errors. Admin can review all test batches. |
| B10 | If an approved fake stale batch is available, inspect its import set and system log as admin. Confirm the worker stopped. In the upload portal choose **Close interrupted upload**, then re-upload the corrected file as a new batch. | Admin closure is recorded, previously imported rows stay intact, and replay does not duplicate matching rows. Faculty cannot perform the admin closure. If no stale fixture exists, record **Blocked** and cite the local automated coverage. |

### C. Intake, Risk, and AI Alternatives

| ID | Steps | Expected result |
| --- | --- | --- |
| C01 | As a fake student with no open case, use **Ask for support**. As assigned adviser, open the new case and check **Source**. | A self-referral is received and opens a case. The student sees only their own request status. |
| C02 | As Faculty A, open **Raise a concern**. Search for a student from their class and for one from Faculty B's class. Submit a concern about the authorized student. | The student picker is scoped to current teaching assignments. The authorized submission appears in **Concerns you raised**. |
| C03 | Send a second portal concern for a student with an open case. As adviser, open the case and the **Case Notes** list. Click **Acknowledge latest concern**. Submit a third concern after the timestamp changes and check each requester view. | Subsequent submissions attach to the open case. Reviewed submissions keep that status and the newest is pending until acknowledged. |
| C04 | Submit a support request for a synthetic student with no adviser. As admin, check **Unassigned intake** and route the case using the team's assignment process. Verify the student/adviser link as well as case assignment. | Request shows **Awaiting assignment** and intake receives the notice in the internal email log. The assigned adviser can see the case once the ownership records agree. |
| C05 | Run a scan on a roster-only synthetic student. Repeat after adding qualifying recent attendance and one due assessment. Use a separate student with stale attendance and assessment data. | Roster-only is **Insufficient evidence** with a blank score. Adequate recent data follows the risk rules. Stale evidence is **Stale evidence** with a blank score. |
| C06 | Use fresh attendance that breaches the attendance rule and has no usable assessment. Run a scan. Then test a sufficient dataset with one excused meeting and a future-due assessment. | Attendance-only can create an adviser review case with a blank numerical score. Excused meetings and future assessments are excluded from calculation. |
| C07 | Change an attendance value so evidence changes but the overall score band stays the same. Rescan and refresh the case. Compare **Latest scan evidence**, **Description**, and **Summary based on scan from**. | The evidence changes and stale AI feedback or summary basis is invalidated until a new summary is written. The original intake description remains. |
| C08 | As admin, use **Rebuild risk history** with approved synthetic historical data. Include an assessment submitted after its due date. Compare snapshots before and after the Manila submission day. | The assessment counts as missed before its submission day. Rebuild creates no cases and preserves snapshots used as case evidence. |
| C09 | On a disposable resolved case, compare the next-day scan with unchanged evidence, then add material fresh evidence that still qualifies. | Unchanged evidence leaves the resolved case closed. Changed evidence can create a new case when rules call for review. Run the same-date duplicate check separately in DEMO-01. |
| C10 | Generate an AI summary on a consented fake case with valid data. Compare figures to the linked snapshot and services to the active service list. As adviser, save **Feedback on this summary**. As admin, inspect the associated AI Log. | The summary is anchored to evidence, recommendations use approved active services, and feedback is attached to the displayed summary. Treat service selection as a separate measure. |
| C11 | Generate a referral draft from a synthetic case with a fake adviser comment. Inspect the AI Log entry for the referral. Test consent-off with DEMO-05. | The payload uses structured authorized inputs. Raw names, student IDs, and adviser comments are absent. Admin-only audit access applies. |
| C12 | Check **Processing status** while a fake item is queued. If a natural provider busy event occurs, compare the queue and audit statuses over time. | The worker can retry temporary errors or use a fallback. Unrelated record edits do not reset queue age. Use the automated tests for queue behavior when the live provider stays healthy. |

### D. Adviser Decisions and Referral Outcomes

| ID | Steps | Expected result |
| --- | --- | --- |
| D01 | On an undecided fake case, try **Dismissed** with no reason. Reload, add a reason, then save. | Blank reason is rejected. A valid dismissal closes the case as **Closed Skipped**. |
| D02 | On another case, choose **Needs info**. Add a fake Case Note. Return to the case. | Case goes pending, then returns to review with the adviser decision cleared after the note. |
| D03 | Try **Confirmed** without **Selected service**. Then use an active service with an active GABAY counselor. On a separate undecided case, use the ordinary **New** referral form as admin and attempt to save. | Confirmation requires a valid configured service and counselor. The system rejects a referral for an unconfirmed case. |
| D04 | Save a confirmed case, then make an unrelated update. Check the Referrals list. If an approved fixture has a missing draft, use **Create missing referral** once. | Only one initial draft exists. Missing-draft recovery creates one draft and reports the case status. |
| D05 | Try **Send to counselor** on a fake draft with **Final note** empty. Then fill a short manual note while AI is **Pending**, if available, and send. Check the recipient and due date. | Blank final note is rejected. A valid manual note sends, and the AI queue leaves the sent referral alone. |
| D06 | As Counselor, try entering first contact before the send time, then a future first-contact time. Try entering a delivery time without description or before first contact. | Each invalid value is rejected. The PDI keeps the saved valid values. |
| D07 | Try saving a past **Next check-in** or sharing a missing date. Then save a future unshared date and compare student portal before and after sharing. | Invalid combinations are rejected. The student sees only a future shared check-in. The counselor retains their own scheduled view. |
| D08 | Save a near-future fake check-in and let it become due. Confirm **My Due Check-ins**. Select **Mark check-in missed** and inspect the timeline. On another open referral, clear a scheduled check-in after switching off sharing. | The due list includes the first item at its time. The timeline records **Missed** or **Cancelled** separately. Missing a check-in does not itself close the referral. |
| D09 | Select **Ongoing** on a sent referral and save. On a different referral, choose **Resolved → Closed without delivering support**, first with blank **Outcome notes**, then with a reason. | Ongoing stays active. Closing without support requires a reason. The student sees **Closed** for that referral instead of **Completed**. |
| D10 | On a sent referral, set outcome **No show**. As adviser, choose a suitable active service and enter **Follow-up or closure reason**, then click **Refer again**. | Original referral stays **No show** and closes incomplete. The case stays active, a new draft links to **Previous referral**, and a second follow-up is unavailable while the new referral is active. |
| D11 | On a separate sent referral, record **Declined by student**. As adviser, try **Close after follow-up** with no reason, then with a reason. | Reason is required. A valid action closes the case incomplete and preserves the declined referral. |
| D12 | On a disposable final referral whose case is still open, try clearing the outcome or changing it as Counselor. As GABAY admin, enter **Outcome correction reason** before making an allowed final correction. | Clearing is blocked. Final corrections require an admin and a reason. An allowed correction leaves an audit note and does not return the referral to ongoing. |

### E. Scheduled Work, Reporting, and Maintenance

| ID | Steps | Expected result |
| --- | --- | --- |
| E01 | Send a fake referral and check **System Logs → Emails** as system admin. Look for the notification linked to the `GRF`. Repeat for portal intake, case ready, and a final referral outcome while respective fixtures are active. | Expected records appear in the email log and go to the configured fake recipients. Student names and IDs stay out of referral reminder email content. |
| E02 | Save a future check-in, let it become due, then as system admin run **GABAY - Remind counselors of due check-ins**. Inspect the internal email log and run the job again for the same unchanged time. | One due-check-in reminder is logged for that schedule. Running again does not duplicate it. |
| E03 | On an open undecided fake case, check **Task SLAs** for **GABAY - Adviser review: 3 business days**. Record a decision. For an approved escalation demo, the owner can use the existing SLA simulation on a separate fixture. | SLA attaches and completes after a decision. In the escalation fixture, the program head group is notified through the email log. |
| E04 | Check the sent referral's **Follow-up due**. After it comes due, inspect the reminder log and the flow execution. Resolve the referral and check the execution again after the next wait interval. | The periodic reminder concerns the still-open referral. A final outcome ends the reminder cycle after the flow reevaluates it. |
| E05 | As system admin, run **GABAY - Nightly program stats** if today's snapshot is unpublished. In **GABAY → Program Stats**, check program, term, and **Computed on**. Run the job again the same day. | A successful new-day run becomes current. The same-day rerun keeps the published timestamp and totals. A failed new-day publication stays covered by the local regression test. |
| E06 | Compare Program Stats listing with the Program Overview Dashboard. Review first-contact wait, documented support, and due check-in counts on available aggregate rows. | The dashboard shows program-level measures. The list includes follow-through measures. Historical backfill can leave fields blank where the measures cannot be reconstructed. |
| E07 | As admin, inspect **AI Governance Dashboard** and the relevant AI Log entries after a generated and fallback example. | The dashboard and logs distinguish production of a draft, adviser feedback, and fallback activity. Verify data dates before comparing totals. |
| E08 | On an isolated fake term if available, test admin-configured active term dates and matching teaching assignment, then compare scan and stats term. Confirm previous case program attribution using an approved fixture. | The active term controls faculty uploads and scoped processing. Existing cases retain their program at opening for reporting. |
| E09 | Only in an isolated development instance containing synthetic records, and with the owner's approval, run **GABAY - Apply content retention** against eligible fixtures. Compare an old batch and AI Log row before and after. If that environment is unavailable, record the live purge as **Blocked**. | Configured retention removes eligible upload payload/detail and AI content while retaining summary metadata. Closed cases, notes, and risk snapshots follow the documented retention boundary. |

### F. Presentation and Portal Usability

| ID | Steps | Expected result |
| --- | --- | --- |
| F01 | On the same projector or shared-screen setup planned for the presentation, open a case, a referral timeline, the student portal, and the dashboard. Switch roles and share again. | Key fields and actions are readable. The presenter can find the planned sections without showing private staff fields in the student view. |
| F02 | With a fake student and faculty user, try the portal pages using keyboard navigation. Also narrow the browser to a mobile-sized window. | Primary links and form controls are reachable. The status messages and upload validation results remain understandable at the smaller width. |
| F03 | Open an empty adviser queue and a fake student support plan without referrals. Then open the adviser queue with two sent fake referrals waiting for contact. | Empty states explain the result. The two referrals are ordered by the longest wait, and the links open the correct records. |

## 4. Record Results and Make the Demo Decision

Use one shared sheet or message per test session. Record the account, fake identifiers, expected behavior, observed behavior, and one screenshot if it helps. A convenient row format is below.

| Test ID | Tester and role | PDI date and time | Fake IDs | Result | Evidence or issue | Owner and retest |
| --- | --- | --- | --- | --- | --- | --- |
| DEMO-01 | Name / GABAY admin | YYYY-MM-DD, Manila time | Student / GCS | Pass, Fail, or Blocked | Screen and observed behavior | Name / date |

- **Ready for live presentation** means DEMO-01 through DEMO-05 pass on the signed-in instance, the role boundaries hold, and the team can repeat the workflow with a fresh demo record. Close any failure that exposes records outside the intended role, loses or duplicates a referral, breaks an essential demo action, or makes the fallback unusable.
- **Record the backup** after the gate passes. Capture the same fake-student story and retain screenshots of the case evidence, adviser queue, counselor timeline, student support plan, and aggregate dashboard.
- **Keep evidence reproducible.** Record the branch commit and PDI test time. Restore temporary settings after authorized admin tests. For another rehearsal, reserve a new fake case or coordinate a scoped reset with the owner before any records are removed.

### Automated Coverage and References

**December 5, 2026 preflight for `74551be`.** All 24 local workflow tests passed, the build passed in an isolated checkout, and a read-only PDI check confirmed the app fields, active risk rules, and counselor and upload handlers. The two Playwright checks skipped because test sessions were unavailable. The team still needs to record results from the signed-in scenarios above.

From the repository root, the owner can run the local checks below. The SDK uses `target` for build output. Run the build from a clean checkout if that directory contains presentation exports. Two browser checks need valid sessions for fake student and faculty users. See the [browser setup](../README.md#browser-checks). Complete the required signed-in scenarios even when the browser checks skip.

```powershell
node --test tests/gabay-workflow.test.cjs
npm run build
npx playwright test tests/gabay-portal.spec.ts --reporter=line
```

- [Existing manual checks and implementation history](qa-checklist.md)
- [Application setup and operating boundaries](../README.md)
- [Capstone design plan](plan.md)
