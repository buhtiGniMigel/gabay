# GABAY upload-only plan (Phase 8)

Status: **APPROVED 2026-11-29, in progress.** Restore point: tag `before-upload-only` on `2d6012a` (pushed).

Progress 2026-11-29: wipe done (the 59 `gby.student.*` users were deleted by hand in the PDI, because
`sys_user` does not allow deletes from other scopes). Sample files uploaded (UPB0001016-0021, 0 rejected),
risk history rebuilt, scan run with the AI queue worker off: 25 open cases (GCS0001029-0053), all scores
identical to `docs/samples/before-wipe.txt` (see `after-upload.txt`). No Gemini calls yet.

Progress 2026-11-29 (AI fixes, step 1 of the AI wrap-up): the first batch run left 5 consenting cases on the
template after **socket timeouts** (GBY-0056, 0031, 0038, 0020, 0024); 0038 and 0020 had a good summary
overwritten by a second copy running at the same time. Fixed in GabayAI: a per-case lock (`ai_status` =
Processing, token, timestamp; 5 minutes = abandoned), timeouts count as busy (template only after 3 busy or
timed-out attempts in a row, counted in `ai_busy_attempts`), and `ai-batch.mjs` waits for any earlier run.
Tested with simulated busy/timeout answers only (no Gemini calls). The AI queue worker is now **off in the
source too** (a deploy would otherwise have turned it back on); it goes back on in step 3.

Approved answers (these override the table below where they differ):
- D1 yes (done). D3 yes (Test Faculty B owns CS-2A). D4 yes, default `1st Sem AY 2026-2027`. D6 yes.
- D2 yes, but a **blank `ai_consent` = no consent** (template, no Gemini call). The sample files carry an
  explicit Y/N with the same 7 no-consent students as today.
- D5 yes for `.xlsx` templates; uploads accept **both `.csv` and `.xlsx`**.
- Upload Batch has a **Status: Processing / Complete / Failed** (uploads run in the background).
- The wipe preview must also show what it **keeps**: Juan's user, the test staff users and their role grants.
- Verification run: the **AI queue worker stays inactive**. First prove the same 25 cases with template
  summaries, then generate real summaries in batches of 10, **Juan first**.

Goal: GABAY ships with **no student data**. Every student, enrollment, attendance row and assessment
comes from a teacher's upload, using GABAY's own templates. The 60 seeded students come back as
sample upload files, so the demo still works and we can prove the upload path gives the same 25 cases.

Kept as they are: support services, risk rules, AI prompts, the 7 test staff users (Juan's user
`gabay.student.juan` is one of them, defined in `src/fluent/security/test-users.now.ts`), roles, ACLs,
flows, dashboards and portal pages.

---

## Decisions I need from you (before step 1)

| # | Question | My recommendation | Why it matters |
|---|---|---|---|
| D1 | The tag `before-upload-only` is **not** in this clone or on GitHub (`git ls-remote --tags` is empty). It may only exist in another copy of the repo. | I create it here on `2d6012a` (the current `main`) and push it. | Without it on GitHub there is no shared restore point. |
| D2 | The roster columns have no **AI consent**. Today 85% of students consent and GBY-0037 tests the no-consent path (QA 5.3). | Add an optional `ai_consent` column (Y/N, blank = N). | If consent defaults to "no", every new case gets the template summary and the AI demo is gone. If it defaults to "yes", that goes against the privacy design. In a real school this column would come from the registrar's consent form. |
| D3 | "Another instructor's section" needs a second instructor. Today **Test Faculty** teaches every enrollment. | Add a test user **Test Faculty B** (`gabay.faculty.b`). Test Faculty uploads IT-2A, Faculty B uploads CS-2A. | Each teacher then owns only their own class, as in a real school. Side effect: Test Faculty can only raise concerns for IT-2A students, Juan included (QA wording changes). The alternative is that Faculty B only uploads the bad file, but then a section owned by someone else still has to exist. |
| D4 | The templates have no **term** column, but enrollments need one and the risk engine filters by term. | The upload page has a Term field, defaulting to `1st Sem AY 2026-2027`. | Keeps the templates short and stops typos in the term. |
| D5 | You asked for templates with an instructions sheet, so they are Excel files. | Ship `.xlsx` templates (sheet 1 = columns plus one example row, sheet 2 = instructions) and accept both `.xlsx` and `.csv` uploads. The templates are built locally with the `exceljs` npm package (new dev dependency, ~1 MB). | A CSV file cannot have a second sheet. Excel turns dates into its own date format; the parser accepts both `yyyy-MM-dd` text and Excel dates, and validation rejects anything else with a clear reason. |
| D6 | Program Stats rows (counts only) were computed from the seeded data. They are not on your delete or keep list. | Delete them too, then rebuild them from the new snapshots (step 5). | Otherwise the program dashboards mix old seeded counts with new ones. |

---

## How the upload works (Import Sets: yes, Fluent supports them)

Fluent SDK 4.14.3 has an `ImportSet` API that creates transform maps (`sys_transform_map`, with field maps,
coalesce keys and transform scripts). Staging tables are ordinary Fluent tables that extend
`sys_import_set_row`. The scoped server API has `sn_impex.CSVParser`, `sn_impex.GlideExcelParser` and
`GlideImportSetTransformer`. So this is built the standard ServiceNow way, all in code.

What Fluent does **not** have is a Data Source record type. We don't need one: GABAY reads the file
itself and writes the staging rows, then runs the transform. (A data source is mainly useful for scheduled
pulls from FTP or JDBC, which a teacher's upload doesn't need.)

Flow for one upload:

1. **Portal page "Upload class records"** (`x_2252533_gabay_upload`, roles faculty and admin). The teacher
   picks the template type and term, attaches the file and clicks Upload. The page creates an **Upload
   Batch** record (state Queued) with the file attached.
2. An event (`x_2252533_gabay.upload.queued`) starts a **Script Action** that runs the batch in the
   background as the system user. Why background: the student user accounts and their student role are
   created here, and the platform can block a faculty session from creating users or granting roles. Large
   files also cannot time out the page. Permission checks are done **in code against the uploader**, not the system
   user (rules below).
3. Script include **`GabayUpload`** reads the file (CSV or Excel), checks the header row against the
   template, and writes one staging row per line into the matching import set table, tagged with the batch.
4. It runs the transform map. Each map's `onBefore` script calls `GabayUpload.validateRow()`. A bad row is
   skipped with `ignore = true`, and its reason is saved as an **Upload Error** row (batch, line number,
   student ID, reason, the original values).
5. Totals go back on the batch: rows read, created, updated, unchanged, rejected. State becomes Done (or
   Failed, with a message, if the file itself could not be read). The page shows the result and the error
   list, and refreshes while the batch is running.

**Re-uploads update instead of duplicating** (coalesce keys):

| Template | Matches an existing record on | Then updates |
|---|---|---|
| Roster: user | email (case-insensitive) | first and last name. An existing user is reused as is (e.g. Juan); a new user gets user name = the part of the email before the @, no password, role student. |
| Roster: student | student_id | user, program, year_level, adviser (looked up by email). |
| Roster: enrollment | student + course_code + section + term | instructor = uploader. |
| Attendance | enrollment + class_date | status |
| Assessments | enrollment + title | type, score, max_score, due_date, submitted, submitted_on |

The roster file has one line per student per course. That's one transform map that targets Enrollment.
Its `onBefore` script creates or updates the user and the Student first, because one row has to land in
three tables and a separate map for each would reject the same row three times.

**Validation rules** (each rejected row gets one plain reason, e.g. *"Line 14: score 25 is more than max
score 20"*):

- All columns required unless noted. `submitted_on` is required only when submitted = Y; `score` is required
  when submitted = Y and must be empty or 0 when N.
- `student_id` up to 40 characters. Email must look like an email. `year_level` 1-6.
- `adviser_email` must belong to an active user with the adviser role.
- Attendance `status` must be present, late, absent or excused (any capitalization).
- Assessment `type` must be quiz, exam, project or activity. `score` and `max_score` are numbers,
  `max_score` > 0, 0 <= score <= max_score.
- Dates `yyyy-MM-dd` (or an Excel date), not in the future, and inside the term's date range (Aug 1 to Jan
  31 for the 1st semester; configurable in a system property).
- **Attendance and assessments attach only to a student already on an uploaded roster for that course
  and section** (the enrollment must exist). Otherwise: *"GBY-9999 is not on the roster for IT 211 IT-2A.
  Upload the class roster first."*
- **Ownership:** a faculty uploader may only touch a course and section where they are the enrollment's
  instructor. A roster upload for a brand-new section makes the uploader its instructor. A roster line for
  a section that already has a different instructor is rejected: *"IT 211 IT-2A belongs to another
  instructor."* GABAY admins can upload anything; for admin roster uploads the instructor stays as it
  was (or is the admin, for a new section).
- If the same student appears twice in one roster file with a different program, year level or adviser,
  the later line is rejected (no silent overwrite).
- A wrong or missing header row fails the whole file before anything is written.

**New records (all scoped, no global changes):**

- Tables: **Upload Batch** (number UPB…, type, term, uploaded by, state, file, totals, message, link to the
  import set), **Upload Error** (batch, line, student ID, reason, raw row), three staging tables
  (`..._imp_roster`, `..._imp_attendance`, `..._imp_assessment`, all string columns).
- Three `ImportSet` transform maps, the `GabayUpload` script include, the event and script action.
- ACLs: faculty create Upload Batches and read their own batches and errors; admin reads all; nobody else
  sees them. Staging tables are admin-only. Students, program heads, advisers and counselors cannot open
  the page.
- Templates: `docs/templates/gabay-roster-template.xlsx`, `...-attendance-...`, `...-assessments-...`,
  built by `scripts/make-templates.mjs` and shipped as attachments on a GABAY record so the portal page
  can link to them (Fluent can't attach files, so a small exec script uploads them after each deploy).
- Cross-scope privileges that come up the first time we run it (e.g. sys_import_set, sys_user_has_role),
  declared in `cross-scope.now.ts` like the existing ones. These are scoped app records, not global changes.

**Risk I will check first (step 2 starts with a small test):** whether a transform map defined in Fluent
runs correctly when started from a scoped script. If it doesn't, the fallback keeps everything above
except the transform map: `GabayUpload` writes the target records directly with the same checks, coalesce
logic and Upload Errors. You would lose the "Import Set Run" history in the platform, nothing else. I'll
tell you before switching.

---

## Rebuild risk history

Today `RiskScoringEngine.backfill(7)` makes snapshots for *today minus 7, 14, ... days*. After an upload
that works only if the data happens to end this week.

New method `rebuildHistory(term)` plus an admin-only UI action **Rebuild risk history** (list header of
GABAY > Open At-Risk Cases, next to **Run risk scan now**; also a button on the upload page for admins):

1. Finds the first and last class or due date in the term's uploaded data.
2. Deletes that term's earlier snapshots **except** any snapshot an At-Risk Case points at (so no case
   loses its evidence).
3. Writes one snapshot per student for each **Friday** from the first full week to the last uploaded date
   (8 for the sample data), never creating cases.
4. Re-points each student's Latest snapshot, then runs `ProgramStats.backfillFromSnapshots` so the
   program-chair trend line works immediately.

It never calls Gemini. After this, **Run risk scan now** adds today's snapshot and opens the cases.

Note for the Q&A: the scan always scores "as of today". If the last upload is old, the 14-day trend window
can be empty and the trend shows "stable". The upload page says so.

---

## Sample files (seed-data.js becomes a generator)

`scripts/seed-data.js` (runs inside the PDI) becomes `scripts/make-samples.mjs` (runs locally with Node,
no PDI access). It keeps the **exact same random generator, seed number and order of random calls**, so it
gives the same 60 names, patterns, scores and dates, Juan included. It writes:

- `docs/samples/roster-it-2a.csv`, `roster-cs-2a.csv` (split by D3; one file if you choose otherwise)
- `docs/samples/attendance-it-2a.csv`, `attendance-cs-2a.csv`
- `docs/samples/assessments-it-2a.csv`, `assessments-cs-2a.csv`
- `docs/samples/bad-rows.csv` with 3 rows: unknown student (GBY-9999), score over max (Juan, 25 / 20), and
  a row for a CS-2A section, uploaded as Test Faculty.

Dates: today's seed puts week 8 on "the most recent Friday", so the data moves with the run date. The
generator takes `--week8-ends yyyy-mm-dd`. By default it uses the **same dates as the data in the PDI
now**, so the uploaded data can be checked against it value by value.

The 10 support services are also in seed-data.js today. They move to `scripts/seed-services.js`
(unchanged; it already updates by name, so their sys_ids stay the same).

---

## Removing the seed data (step 5, only with your go-ahead)

First a **read-only preview script** (`scripts/wipe-seed.js --preview`) prints exact counts per table. I'll
show you that output and wait for your yes. What it targets:

| Delete | Which rows |
|---|---|
| Students | student_id starts with `GBY-` (all 60) |
| Their user accounts | `gby.student.0002` to `gby.student.0060` and their role grants. **Not** `gabay.student.juan`. |
| Enrollments, attendance, assessments | everything pointing at those students |
| Risk snapshots | everything pointing at those students |
| At-Risk Cases, Case Notes, Referrals, AI Logs | everything pointing at those students' cases |
| Program Stats rows | all (if D6 = yes), rebuilt in step 6 |

| Keep |
|---|
| Support services, risk rules, AI prompts, the 7 test staff users (+ Faculty B if D3), roles, groups, system properties, flows, jobs, notifications, dashboards, portal pages |

Left alone because they live in global tables: audit history (`sys_audit`), email log entries
(`sys_email`), and Flow Designer execution history. These hold record numbers, not student data rows.
Task SLAs on the deleted cases: the preview shows their count and whether the platform removes them with
the case. If it doesn't, they are listed as a separate delete for you to approve.

---

## Full run and the "same 25 cases" check (step 6)

1. **Before the wipe:** a read-only script saves the current scoring to `docs/samples/before-wipe.json`:
   for each student, a dry-run score as of a fixed date, plus the list of students with an open case
   (expected 25).
2. Upload the roster files, then attendance and assessments, as the owning teacher (as Test Faculty and
   Faculty B in the portal; I can also run it by script as those users). Then upload `bad-rows.csv`:
   expect 3 rejected rows with the three reasons, and nothing changed.
3. Upload the same roster again: expect 0 created, all unchanged.
4. Rebuild risk history, then **Run risk scan now**.
5. Compare: every student's dry-run score as of the same fixed date equals `before-wipe.json`, and the
   scan opens cases for the **same 25 students**.

**Gemini quota:** the 25 new cases queue about 21 AI summaries (one per consenting student). The queue
worker already keeps to 8 calls a minute, but the free tier also has a **daily** limit. Before step 6 I
will ask you, then let the summaries run in batches of 10 and stop if the daily quota is reached. Students
without a summary yet keep the template until the next day. No referral notes are regenerated.

---

## Build order (each step ends with a QA update and a commit)

| Step | What | Touches the PDI? | Stops for you |
|---|---|---|---|
| 0 | Restore point tag (D1) | no | your answers to D1-D6 |
| 1 | `make-samples.mjs`, sample CSVs, `seed-services.js`; read-only check that the CSVs match the PDI data value by value | read-only | |
| 2 | Upload tables, transform maps, GabayUpload, script action, ACLs, Faculty B; tested by script with the sample and bad files on a **test term** (`TEST upload`) so the real data is untouched; test rows removed after | deploy + test rows | before removing the test-term rows (they're new, but it's still a delete) |
| 3 | Excel templates, portal page "Upload class records" | deploy | |
| 4 | Rebuild risk history (engine, UI action, program stats) | deploy | |
| 5 | Wipe preview, then the wipe | **deletes data** | **yes: you approve the exact counts** |
| 6 | Full run and the 25-case check | uploads, scan, AI | **yes: before the Gemini calls** |
| 7 | Docs: plan.md data section, qa-checklist (new Phase 8 section; 0.4 and Phase 3 rewritten for uploads), retire scripts that only made sense with seeding (`seed-data.js`, `verify-seed.js`) | no | |

After step 2 the QA checklist gets a **Phase 8** section (upload, validation, ownership, re-upload,
rejected rows, templates, rebuild history). The **Phase 3: Seed data** section becomes "Sample upload".

## Out of scope (say if you want any of them)

- Deleting a student who is left out of a later roster (re-uploads only add or update; removing a student
  is done by an admin who sets Active = false).
- Scheduled pulls from a real SIS or LMS (the transform maps are ready for it; it would need a Data Source,
  which is set up in the PDI UI).
- Uploading Case Notes or referrals.
