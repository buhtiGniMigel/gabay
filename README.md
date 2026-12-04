# GABAY

GABAY is a ServiceNow app for early student support. It scores academic evidence with configurable rules, helps advisers draft referrals, and tracks counselor follow-through. The [design](docs/plan.md) and [manual QA checklist](docs/qa-checklist.md) describe the workflows and test roles.

For the team rehearsal, start with the [presentation QA runbook](docs/presentation-qa-runbook.md). It includes test accounts, a signed-in demo walkthrough, and feature-by-feature scenarios.

For teacher test data, use the [authorized upload templates and independent AI test prompts](docs/qa-ai-test-pack.md).

## Build and deploy to a development instance

1. Install the locked dependencies with `npm ci`.
2. Run `node --test tests/gabay-workflow.test.cjs` and `npm run build`.
3. Have the project owner configure the ServiceNow SDK alias `pdi`, then run `npm run deploy -- --auth pdi --demoData=false --skip-flow-activation` from this directory.
4. For a fresh instance, check that the adviser-decision and referral-follow-up flows are active in Flow Designer. Follow the QA checklist to assign fake test roles, configure teaching assignments and services, and prepare the synthetic demo data. Keep outgoing email disabled for the demo.
5. The project owner configures the encrypted Gemini property in the PDI. The app can use its built-in templates without a key. Run `scripts/verify-ai-setup.js` through the scoped ServiceNow SDK to check configuration without displaying the key.
6. Leave the built-in semester name or set `x_2252533_gabay.active_term`. For a custom term, set `x_2252533_gabay.active_term_start` and `x_2252533_gabay.active_term_end` with dates in `YYYY-MM-DD` format.

## Browser checks

The Playwright checks use a development PDI and read-only pages. Set `GABAY_PDI_URL` to that instance and provide `GABAY_STUDENT_STATE` or `GABAY_FACULTY_STATE` as paths to local Playwright session files for fake test users. Store session files under the ignored `playwright/.auth/` directory. Run `npx playwright test tests/gabay-portal.spec.ts`. Checks skip when a required session is unavailable. The manual checklist covers actions that change records.

## Record retention

Use only fake records in the development instance. Upload payloads and AI log contents can expire through the existing retention job when `x_2252533_gabay.retention.upload_days` and `x_2252533_gabay.retention.ai_detail_days` are set. Closed cases, notes, and risk snapshots have no automatic expiry. Agree on retention and archival rules for those records with the institution before considering a real-data rollout.
