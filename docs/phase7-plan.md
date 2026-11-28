# GABAY Phase 7 plan

Phase 7 makes GABAY presentable to each audience. It is split into four parts, one per session.
Build only the part the prompt asks for. The design source is docs/plan.md ("Dashboards", "Service
Portal", "Adviser Workspace").

Status: **7a done** (2026-11-28). 7b, 7c, 7d not started.

Ground rules for every part:
- Fake data only. Program heads never see a student name, ID or case.
- Stop and ask before: global scope, deleting data, real email, more than 10 Gemini calls.
- If Fluent cannot build something (dashboards, UI Builder, portal pages), say so and give
  click-by-click PDI steps instead.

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

## 7b. Dashboards (Platform Analytics; likely UI steps, not Fluent)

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

## 7c. Service Portal

1. Student **"My support plan"** page: the student's own referrals and services, in supportive
   wording only. Never the words "at-risk", "risk score" or "risk level".
2. Student **self-referral** record producer: creates a case with source = Self-referral, assigned
   to the student's adviser.
3. Faculty **"Raise a concern"** record producer: student lookup limited to students in the faculty
   member's classes, category, description; creates a case with source = Faculty concern.
4. ACLs / query rules so students see only their own records and faculty only concerns they raised.

## 7d. Case form polish (classic form, not UI Builder)

1. Move the AI section (AI summary, AI recommendations, AI status, "AI-generated: review before use")
   near the top of the At-Risk Case form.
2. Referral note signature with the real adviser name: added **locally** after the AI draft returns
   (e.g. in GabayAI or the referral flow), never included in the Gemini payload. Verify in the AI Log
   redacted input that no adviser name is sent.
