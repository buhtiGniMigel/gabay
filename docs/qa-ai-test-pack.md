# GABAY teacher templates and independent AI checks

Use this pack with the [presentation QA runbook](presentation-qa-runbook.md). Each tester uses their own synthetic dataset and records an expected result before looking at GABAY's output. An outside AI can help prepare records or check calculations. The active rules, accepted source rows, and saved ServiceNow records determine the result.

## 1. Use the Authorized Teacher Templates

As **Test Faculty** or **Test Faculty B**, choose **All → GABAY → Upload Class Records** in ServiceNow. You can also click **Upload class records** on the faculty **Raise a concern** page or use the [direct upload link](https://dev392788.service-now.com/sp?id=x_2252533_gabay_upload). Download the workbook matching the type you will upload. The repository copies below are byte-for-byte matches for the downloads bundled with the app.

| Upload order | Official workbook | One row represents |
| --- | --- | --- |
| 1 | [Class roster](templates/gabay-roster-template.xlsx) | A registered student enrolled in one course and section |
| 2 | [Attendance](templates/gabay-attendance-template.xlsx) | One student's attendance at one class meeting |
| 3 | [Assessments](templates/gabay-assessments-template.xlsx) | One assessment for an enrolled student |

1. Ask the **GABAY admin** to create or designate a test Student linked to a fake account, set the adviser, and approve the instructor for the active term, course, and section in **GABAY → Teaching Assignments**. Use an approved fake student per tester and a distinct QA label, such as `QA-A-01` after the admin registers that ID. AI consent is managed on the Student record.
2. Open the template's **Template** sheet. Preserve the headers and remove the `EXAMPLE-001` row. Put only synthetic data in that sheet. Excel uploads read the first sheet. For CSV, export its rows as a separate `.csv` file.
3. Upload the roster first. Select the matching type and active term, then use **Preview validation** and inspect **Your uploads**. A preview does not write enrollment, attendance, or assessment rows. Select **Upload** after checking the preview. Repeat for attendance and assessments after the roster finishes.
4. Use `YYYY-MM-DD` for dates. Attendance accepts `present`, `late`, `absent`, and `excused`. Inside one file an attendance key is student, course, section, and meeting date. For assessments, keep `assessment_id` stable when correcting a title or score. Use `quiz`, `exam`, `project`, or `activity`. When `submitted=Y`, provide `score` and Manila `submitted_on` in `YYYY-MM-DD HH:mm`. When `submitted=N`, leave both blank in the template. Copy the real active term and approved course values from the fake fixture.
5. Confirm the batch totals and line errors. Only after the uploads finish, have the GABAY admin open **GABAY → Open At-Risk Cases → Run risk scan now**. Open the fake student's latest **Risk Snapshot** and compare it with the expected answers. The risk scan uses accepted academic records in ServiceNow.

## 2. Assign the Test Work

| QA role | Create your own synthetic fixture | Use prompts |
| --- | --- | --- |
| Upload tester | A registered fake student with two enrollments, valid rows, and a separate file with controlled errors | 1 and 2 |
| Scoring tester | A distinct fake student with fresh, incomplete, or stale data. Include an excused meeting or a late submission. | 2 |
| Adviser and AI output tester | A fake case with a snapshot and active support services. Use a second fake student with consent off. | 3 |
| Counselor and access tester | A sent fake referral plus a separate scenario for missed or declined follow-up | 4 |

Each person may use their own approved AI to help with the assigned lane. Paste the common instructions before the lane-specific prompt. Replace the bracketed fields with approved synthetic values. Keep real names, school IDs, production exports, internal links, and credentials out of outside AI tools.

### Common instructions for every QA prompt

```text
I am manually testing the GABAY capstone in its ServiceNow development instance. All records I provide are synthetic. Work only with the supplied facts and rules. Do not contact the instance, take actions for me, invent identifiers assigned by ServiceNow, or infer diagnoses or student intent.

Separate expected behavior from observed behavior. If an input or rule is missing, name it and leave the corresponding check undetermined. Give me a compact checklist with inputs, expected results, and fields I should compare in ServiceNow. I will run the checks and enter what the app actually showed.
```

### Prompt 1 — Generate Synthetic Rows in the Teacher Templates

```text
Act as a QA fixture writer. Use these already-approved fake values only:

Active term and date window: [TERM AND START/END]
Scan date in Manila: [YYYY-MM-DD]
Admin-registered fake student ID: [FAKE ID]
Approved course and section A: [COURSE, SECTION]
Approved course and section B: [COURSE, SECTION]

Return three separate CSV blocks, one for each official workbook. Use these headers exactly:

student_id,course_code,section
student_id,course_code,section,class_date,status
student_id,course_code,section,assessment_id,type,title,score,max_score,due_date,submitted,submitted_on

In the roster block, include one enrollment in each approved class. In class A, create two distinct recent non-excused meetings and, optionally, one excused meeting. Create one completed due assessment and two missed due assessments with distinct stable IDs. Class B stays roster-only so I can verify missing class coverage. Use dates inside the active term and at or before the scan date. Use YYYY-MM-DD and Manila YYYY-MM-DD HH:mm. Use present, late, absent, or excused for attendance and quiz, exam, project, or activity for assessment type. Submitted rows must have Y, a score between zero and max_score, and a timestamp. Missed rows must have N and blank score and timestamp. Keep all IDs and formatting exactly as supplied.

Then give a separate negative-test CSV using the attendance header. Make one controlled invalid status or duplicate key and tell me why the preview should reject that line. Keep the valid dataset separate from the negative file. Print a row count for each file so I can reconcile the upload results. Do not include real names or any roster identity or consent columns.
```

### Prompt 2 — Calculate the Expected Snapshot Before Running GABAY

```text
Act as an independent QA analyst. I will give you the scan day, active risk rules, and the synthetic roster, attendance, and assessment rows accepted by the uploader. Compute expected results before I give you GABAY's output.

Scan day in Manila: [YYYY-MM-DD]
Active term: [TERM]
Active rules, including weights, operators, and thresholds: [PASTE CONFIGURED RULES]
Accepted synthetic rows: [PASTE CSV OR TABLES]

Apply the following engine rules to the accepted rows only:
- Attendance counts present and late as attended and absent as not attended. Exclude excused meetings and meetings after the scan day. Show the numerator and denominator.
- For assessments due by the scan day, count unsubmitted items and items submitted after the end of the scan day in Manila as missed. Omit future-due assessments. Calculate the arithmetic mean of each usable submitted assessment's percentage, not total points divided by total maximum points. Missing submissions do not contribute zeroes to the score average.
- Report course coverage for every enrolled class, including classes with neither attendance nor assessment evidence. Show counts used and the latest evidence date by source. A due missed submission contributes to assessment evidence coverage.
- Compare the most recent 14 calendar days, including the scan day, with earlier records. Compare attendance rates and mean assessment percentages where both windows are usable. Use assessment due dates to choose the window. A decline of at least 15 attendance points or 10 score points is declining. Otherwise a gain of at least 10 points in either comparable measure is improving. Other comparable cases are stable. If neither measure is comparable, use unknown. Report displayed percentages rounded to one decimal; use the unrounded deltas for the trend decision.
- Require active rules, at least two non-excused recorded meetings, and at least one usable or missed due assessment. If any requirement is missing, leave the numerical score blank and mark the evidence insufficient. If assessment or attendance evidence is more than 21 days old, leave the score blank and mark stale after checking the minimum-evidence rule. An attendance-only review flag can still apply if recent attendance breaches the configured rule with at least two recent non-excused meetings.
- Apply the supplied active rules to the eligible indicators (rounded percentages for threshold comparisons), sum the triggered weights, and cap the score at 100. Use Low below 30, Medium from 30 through 59, and High from 60. Do not assume a new case after a past closure if I did not provide the case history.

Return a compact expected snapshot with scan date, attendance rate, average score, missed count, trend, triggered rules, score, band, and class coverage. Show the arithmetic. Do not revise these expected values after I paste GABAY's actual result. Instead, report each difference with the input row or rule that explains it, or mark it for investigation.
```

### Prompt 3 — Audit the GABAY Summary and Recommendations

```text
Act as a reviewer of draft student-support text. Use only the synthetic snapshot, current active support services, and the exact GABAY text I provide.

Test case: [CONSENTED OR CONSENT OFF]
Saved snapshot and scan date: [PASTE INDEPENDENTLY CHECKED FAKE SNAPSHOT]
Active support services: [PASTE APPROVED SERVICE NAMES]
AI status, case summary, suggestions, and referral draft if relevant: [PASTE GABAY OUTPUT]

Extract each factual claim, number, date, and suggested service. Compare it with the snapshot and the approved service list. Mark each claim Supported, Contradicted, or Insufficient evidence. Flag unsupported explanations, promises, diagnoses, or suggestions outside the active service list. If evidence is stale or incomplete, verify the text calls out that limitation. If consent is off, expect the template fallback and tell me to verify the status on the case and the matching audit row. Check that the adviser still selects the service, edits or approves the note, and sends the referral.

Return a claim-by-claim table and any discrepancy I should record. Judge factual accuracy and suitability. Do not treat different wording or a different valid service as a failure on its own. Do not use another model's agreement as evidence that the application is correct.
```

### Prompt 4 — Predict the Counselor, Adviser, and Student Views

```text
Act as a manual workflow QA coach. I will provide fake timestamps and a synthetic referral scenario. Create a step-by-step checklist for the counselor, the assigned adviser, another adviser, and the student. Use these GABAY rules:

- An adviser explicitly sends the referral. An assigned counselor can see it after send. Acknowledging it is separate from first contact.
- The adviser waiting queue lists sent, active referrals without first contact. It is oldest first and scoped to the adviser. First contact must be recorded from the send time through now.
- The counselor can schedule a future check-in, reschedule it, complete it, cancel it, or mark it missed after it becomes due. Timeline events distinguish those actions. The student sees a future check-in only when it is explicitly shared.
- A resolved referral requires documented support and delivery time, or an explanation for closing without support. The student sees Completed for documented support and Closed for closure without it. A missed check-in does not itself set referral outcome to No show.

My fake timeline and chosen outcome: [PASTE TIMES AND OUTCOME]

For each step return the role, action, expected saved record change, expected queue or student view, and an evidence field I should capture. Include one invalid date or blank-resolution check. Clearly separate checks I can do now from checks requiring the scheduled time to pass.
```

## 3. Sanity-Check One Known Answer

Use one fresh class with two `absent` meetings, one completed assessment at `8 / 20`, and two due unsubmitted assessments. A second enrolled class has no academic records. Both courses belong to the same synthetic student and term. Place all rows within the recent comparison window and leave earlier evidence empty. With the default seeded rules, the expected snapshot is below.

| Measure | Expected result |
| --- | --- |
| Attendance | `0 / 2 = 0%` |
| Average assessment percentage | `8 / 20 = 40%` |
| Missed submissions | `2` |
| Trend | Unknown, because earlier comparison evidence is unavailable |
| Class coverage | Two attendance records and three due assessments from the first class. No evidence used from the second. |
| Triggered weights | Low attendance `30`, low average score `25`, missed submissions `20` |
| Risk score and band | `75`, High |

Run this known answer before trusting a generated fixture. If active rules differ from the default, recalculate the expected rule contributions before the scan.

## 4. Compare and Report

1. Save the expected values and the accepted input rows before you run the PDI scenario. Check important numbers by hand or with a spreadsheet formula. The independent AI's prose is an aid to review.
2. Save the download type, term, scan date, accepted/rejected counts, rule weights, and fake IDs you used. For AI checks, record the exact synthetic claim and the snapshot field supporting it.
3. Compare values in order: upload results, saved academic rows, snapshot fields, generated text, and finally role-specific workflow behavior. This lets the team distinguish a bad fixture, an ingestion error, a score discrepancy, and an unsupported AI claim.
4. Record differences using the runbook's [results format](presentation-qa-runbook.md#4-record-results-and-make-the-demo-decision). Attach the expected value, the observed value, and the source rows or saved fields. Do not mark a scenario passed solely because an AI returns a plausible answer.
