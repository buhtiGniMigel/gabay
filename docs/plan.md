# GABAY: AI-Assisted Student At-Risk Referral System — Capstone Plan

Nov 28, 2026 · @Gyrald MIgel Belen

## Executive summary

GABAY (Cebuano/Filipino for "guide") is a ServiceNow scoped app that spots students showing early signs of academic risk, uses AI to summarize the evidence and suggest supportive next steps, and keeps advisers in control of every decision.

**Problem.** Attendance, grades, missed submissions and referral history sit in separate places. Advisers usually notice a struggling student only after midterms, when recovery is hardest.

**Solution.** GABAY pulls those records into one place, scores risk with transparent rules every night, and opens a case when a student crosses a threshold. AI writes a short evidence summary and drafts referrals, grounded only in the school's real support services. The adviser confirms, edits or dismisses; nothing reaches a student or counselor without a human decision.

**What makes it industry-ready, not just a class project:**

- Configurable risk rules (admins tune thresholds without code)
- Least-privilege access aligned with the Data Privacy Act of 2012 (RA 10173)
- Pseudonymized AI calls, an audit log of every AI output, and a non-AI fallback
- Measurable outcomes on a dashboard: time to adviser review, referral follow-through, AI acceptance rate

**Scope for this capstone:** one institution, one term, seeded with realistic fake data. No real student records go into the PDI.

## Personas and roles

Six roles, each seeing only what its job needs. Students never see a "risk" label; they see a support plan, which avoids stigma.

| Persona | ServiceNow role | What they do | What they can see |
| --- | --- | --- | --- |
| Adviser | x\_gabay.adviser | Reviews flagged cases, confirms or dismisses, picks interventions | Cases and indicators of their own advisees only |
| Guidance counselor | x\_gabay.counselor | Accepts referrals, logs sessions and outcomes | Referrals assigned to them plus the adviser's referral note |
| Faculty | x\_gabay.faculty | Raises a concern about a student in their class | Status of concerns they raised |
| Student | x\_gabay.student | Views own support plan, self-refers, books a consultation | Own plan and referrals; no risk score |
| Program chair | x\_gabay.program\_head | Monitors trends, handles escalations | Aggregated dashboards; no case notes |
| Data steward / admin | x\_gabay.admin | Imports records, tunes risk rules and prompts | Everything, with audit trail |

Use your actual scope prefix (e.g. `x_1234_gabay`); ServiceNow generates it per instance.

## Solution architecture

Four layers on one Now Platform instance: data comes in, a rules engine flags students, an AI service assists, and role-specific views let people act.

&#91;embedded content: GABAY architecture · 4 layers plus security\]

The AI service is isolated behind one Script Include, so swapping the LLM provider or moving to Now Assist touches one place. Portal forms feed cases directly, alongside the nightly scan.

## Data model

Twelve tables: four hold source records, five run the case process, three are configuration so the system can be tuned without code. Prefix every name with your scope.

| Table | Extends | Purpose | Key fields |
| --- | --- | --- | --- |
| Student | — | One row per student | student\_id, user (sys\_user), program, year\_level, section, adviser (sys\_user), ai\_consent (true/false), active |
| Enrollment | — | Student in a course for a term | student, course\_code, term, section, instructor |
| Attendance | — | One class meeting | enrollment, date, status (present / late / absent / excused) |
| Assessment | — | Quiz, exam, project, activity | enrollment, type, title, score, max\_score, due\_date, submitted, submitted\_on |
| Risk Snapshot | — | Nightly computed indicators, kept as history for trends | student, term, computed\_on, attendance\_rate, avg\_score\_pct, missed\_submissions, trend (improving / stable / declining), risk\_score (0–100), risk\_level, triggered\_rules |
| At-Risk Case | Task | The adviser's work item | student, latest\_snapshot, source (auto / faculty / self), risk\_level, ai\_summary, ai\_recommendations, ai\_status, adviser\_decision (confirmed / dismissed / needs info), dismissal\_reason |
| Referral | Task | Handoff to a support service | case, service, assigned\_to, ai\_draft\_note, final\_note, due\_date, outcome (resolved / ongoing / declined by student / no show), outcome\_notes |
| Case Note | — | Consultation notes | case, author, note, extracted\_concerns, extracted\_actions, follow\_up\_date, visibility (adviser only / shared with counselor) |
| AI Log | — | Every AI call, for audit and metrics | case, feature, prompt\_version, redacted\_input, output, model, latency\_ms, status, user\_action (accepted / edited / rejected / regenerated) |
| Config: Risk Rule | — | Weighted thresholds admins can edit | name, indicator, operator, threshold, weight, active |
| Config: Support Service | — | Real campus services the AI may recommend | name, office, description, eligibility, contact, active |
| Config: AI Prompt | — | Versioned prompt templates | feature, version, system\_prompt, output\_schema, active |

Risk Snapshot is the quiet star: because it keeps history, the dashboard can show a student's trend, and the AI can say "declining for three weeks" instead of just "low score".

Extending Task gives the case and referral tables assignment, state, SLAs, work notes, and approvals for free.

## Security and responsible AI

This is student data, so trust is the feature panels will probe hardest. Build these in from day one, not as a slide at the end.

**Access control**

- Row-level ACLs with script conditions: an adviser reads a case only if `current.student.adviser == gs.getUserID()`. Add a before-query business rule so lists and reports also filter, not just forms.
- Counselors see referrals assigned to them and the adviser's final note, never raw case notes marked adviser-only.
- Program chairs get reports on Risk Snapshot aggregates only; no ACL grants them case or note records.
- Field-level ACLs make every `ai_*` field read-only to everyone except the system.

**AI guardrails**

1. **Pseudonymize.** The AI receives a case token and indicators, never names, student IDs, or note text tagged adviser-only.
2. **Ground.** Recommendations may only name services from the Support Service table, passed into the prompt. The parser drops anything else.
3. **Constrain language.** Prompts forbid diagnoses, mental-health labels, and predictions about the student's future. Output is supportive and evidence-based.
4. **Human in the loop.** A data policy blocks creating a referral until `adviser_decision` is confirmed. Dismissals require a reason.
5. **Label and log.** AI text shows an "AI-generated, review before use" badge. Every call and the adviser's response (accepted / edited / rejected) goes to AI Log.
6. **Consent and opt-out.** If `ai_consent` is false, the case uses a rule-based template instead of the AI.
7. **Fail safe.** If the API errors or times out, the case gets the template summary and `ai_status = fallback`. The process never blocks on AI.

**Privacy compliance (PH context):** note in the PPT that the design follows the Data Privacy Act principles of transparency, legitimate purpose and proportionality: only academic indicators, only for support, only to people who need them. Closed cases can be archived after the term via a scheduled job.

## Workflows and automation

Every case, however it starts, passes through one adviser decision before anything reaches a counselor or student.

&#91;embedded content: case lifecycle · 3 entry points, 1 adviser decision\]

**Flows to build in Flow Designer**

1. **Nightly Risk Scan** (scheduled): runs the scoring Script Include for each active student, writes a Risk Snapshot, opens a case when risk is medium or high and no case is open, or updates the open one.
2. **Case Intake** (on case create): calls the AI subflow, assigns the student's adviser, sends a notification.
3. **Adviser Decision** (on case update): confirm creates a Referral and triggers the AI note draft; dismiss requires a reason and closes; needs info waits for a new Case Note, then regenerates the summary.
4. **Referral Follow-up**: waits 7 days, checks the outcome, reminds the counselor, and loops while the referral is ongoing.
5. **Faculty concern and self-referral**: record producers on the portal that open a case with the right source.
6. **SLA escalation**: if an adviser has not reviewed a case in 3 business days, notify the program chair.

**Risk scoring** stays transparent: each active Risk Rule adds its weight when triggered (e.g. attendance below 80%, average below 70%, 2+ missed submissions, declining trend), giving a 0–100 score. The triggered rules are stored on the snapshot, so anyone can see exactly why a student was flagged. Tune the example thresholds with your instructor.

## AI features

AI shows up at five points in the workflow, all through one shared integration, so the extra features cost little once the first one works. The first two are required by the spec; build them first.

| # | Feature | Trigger | AI gets | AI returns | Human control | Priority |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Case evidence summary | Case created or snapshot changes | Indicators, last 4 snapshots, triggered rules | 3–5 sentence summary citing specific numbers | Adviser reads before deciding | Must |
| 2 | Supportive action recommendations | Same call as #1 | Indicators + active Support Services list | 1–3 services from the list, each with a one-line reason | Adviser picks, edits, or ignores | Must |
| 3 | Referral note drafter | Adviser confirms and picks a service | Summary, chosen service, adviser's comment | Polite handoff note to the counselor | Adviser edits before sending | Should |
| 4 | Consultation note extraction | Adviser saves a Case Note | Note text (pseudonymized) | Concerns, agreed actions, follow-up date as structured fields | Adviser confirms extracted fields | Should |
| 5 | Weekly caseload briefing | Monday scheduled flow | Adviser's open cases (tokens only) | "Who needs you this week" email, prioritized | Informational only | Stretch |

**Stretch: Predictive Intelligence.** Train a classification solution on faculty concern text to auto-set category and urgency. It runs inside the platform with no external API, but needs a few hundred labeled records, so only attempt it after everything above works.

**How it is built**

- **Script Include `GabayAI`** with one method, `run(featureKey, payload)`. It loads the active prompt from Config: AI Prompt, redacts the payload, calls the LLM, validates the JSON against the output schema, writes AI Log, and returns the result or a fallback.
- **REST Message `GabayLLM`** pointing at an LLM API. Gemini's free tier is the cheapest option for students; any provider works since only this record changes. Store the key in an encrypted system property or credential, never in a script.
- **Called asynchronously** from a Flow Designer custom action, so the form never freezes while the AI thinks.
- **If your instance gets Now Assist access**, swap the REST call for a Now Assist skill. The rest of the design stays the same, which is a good point to make to ServiceNow people.

**Example system prompt for feature #1 and #2**

```
You help university advisers review academic indicators.
Use ONLY the data provided. Cite specific numbers.
Never diagnose, label, or speculate about health, family, or character.
Recommend 1-3 services ONLY from the provided list, by exact id.
Return JSON: {"summary": string, "recommendations": [{"service_id": string, "reason": string}]}
```

## User experience

Three front ends, one per audience: a workspace for staff, a portal for students and faculty, and dashboards for leadership.

**Adviser Workspace** (build with App Engine Studio's workspace template; it uses UI Builder)

- Landing page: "My caseload" list sorted by risk level and days waiting, with counts for new, awaiting review, and overdue
- Case page: an evidence panel (indicator cards plus a trend chart from Risk Snapshots) beside an AI panel (summary, recommended services, AI badge)
- Buttons on the AI panel: Accept, Edit, Regenerate, Use template. Each click writes to AI Log
- Decision bar: Confirm and refer, Needs more info, Dismiss (reason required)

If UI Builder eats too much time, fall back to the classic form with UI actions and a formatter. It works the same; it just looks less modern.

**Service Portal** (reuse what you learned in the Service Portal labs)

- Student: "My support plan" page, a self-referral record producer, and a consultation booking form
- Faculty: "Raise a concern" record producer with student lookup, category, and description
- Copy wording carefully: "support" and "check-in", never "at-risk"

**Dashboards** (Platform Analytics)

| Audience | Widgets |
| --- | --- |
| Program chair | Students by risk level per program; cases opened per week; median days to adviser review; referral outcomes by service |
| Adviser | My open cases by state; overdue follow-ups; my students whose trend is declining |
| Admin / AI governance | AI calls per day; acceptance vs edit vs reject rate; fallback rate; average latency |

The AI governance dashboard is the one that will impress ServiceNow people most. It proves you measure whether the AI actually helps.

## Build plan, team split, timeline

You have about 11 days to the Dec 9–11 presentation, with the architecture and PPT due the first week of December. The rule: get the Must tier working end to end first, then add features. A polished small system beats an ambitious broken one.

**Scope tiers**

- **Must:** 12 tables, roles and ACLs, seed data, nightly risk scan, case lifecycle flow, AI features #1–2 with fallback, AI Log, adviser case view, one program-chair dashboard
- **Should:** AI features #3–4, faculty concern and student self-referral on the portal, SLA and escalation, AI governance dashboard
- **Stretch:** Adviser Workspace in UI Builder, weekly briefing (#5), Predictive Intelligence

**Team split** (assumes four members; merge lanes if you have fewer)

| Member | Owns | First deliverable |
| --- | --- | --- |
| A — Data and security | Tables, roles, ACLs, import sets, seed data script | All tables plus 60 fake students with attendance and scores |
| B — Automation | Risk scoring Script Include, Risk Rule config, all flows, SLAs, notifications | Nightly scan creates cases correctly |
| C — AI | `GabayAI` Script Include, REST Message, prompts, AI Log, fallback | Feature #1 returning valid JSON for one case |
| D — Experience and pitch | Portal, case form or workspace, dashboards, architecture diagram, PPT, demo script | Architecture slide plus portal pages |

**Timeline**

1. **Nov 28–29 — Setup.** Request the group PDI, create the scoped app, link it to a GitHub repo through Studio, create tables and roles. Write the seed data script.
2. **Nov 30–Dec 2 — Core engine.** Risk scan and case creation working; REST Message returns a response; ACLs tested by impersonating each role. D drafts the architecture slides from this doc.
3. **Dec 3–5 — Must tier done.** AI #1–2 live on cases, lifecycle flow, first dashboard. **Submit architecture/PPT** by your instructor's first-week deadline.
4. **Dec 6–7 — Should tier.** Referral drafter, note extraction, portal forms, governance dashboard.
5. **Dec 8 — Freeze.** No new features. Full run-through per role, fix bugs, record a backup demo video.
6. **Dec 9–11 — Present.**

**Shared PDI rules**

- Commit to GitHub at the end of every work session. PDIs get reclaimed after a stretch of inactivity, and losing the instance a week before demo is the most common way groups fail.
- One person edits a given table or flow at a time; announce in the group chat.
- Log into the PDI at least daily so it stays active.

## Demo script and presentation tips

Tell one student's story from first warning sign to support, in about 8 minutes, switching roles live.

1. **The problem (1 min).** "Juan" (fake) is missing classes and late on submissions. Without GABAY, his adviser finds out after midterms.
2. **Detection (1 min).** As admin, run the risk scan. Juan's case appears with his indicators and declining trend.
3. **AI assist (2 min).** As adviser, open the case. Show the AI summary citing real numbers and the recommended services. Edit one sentence, then confirm and refer to peer tutoring. Show the AI-drafted referral note.
4. **Handoff (1 min).** As counselor, accept the referral and log the first session.
5. **Student view (1 min).** As Juan on the portal, show his support plan. Point out there is no "at-risk" label anywhere.
6. **Trust (1 min).** Impersonate another adviser: they cannot see Juan. Turn off the API key: the case falls back to the template. Open AI Log.
7. **Impact (1 min).** Program-chair and AI governance dashboards.

**Seed data matters.** Generate 60 students across three patterns: stable, gradually declining, and sudden absence. The demo only convinces if the data looks like a real class.

**Questions to rehearse answers for**

- What if the AI is wrong? (Adviser decides; AI Log tracks reject rate.)
- Is it biased? (It sees only academic indicators, no demographics; rules are visible and editable.)
- What about privacy law? (Pseudonymization, least privilege, consent flag.)
- What does it cost to run? (One small LLM call per case; fallback when unavailable.)
- How would a real school adopt it? (Import sets for their SIS/LMS exports; config tables for their rules and services.)

**Pitch framing for ServiceNow people:** emphasize platform-native patterns (scoped app, Task extension, ACLs, Flow Designer, configurable rules) and that the AI layer is swappable for Now Assist. That shows you think like a platform developer, which is what they hire for.
