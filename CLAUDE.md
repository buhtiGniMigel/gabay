# GABAY project rules

## What this project is
GABAY is a ServiceNow scoped app for capstone use case #63, AI-Assisted Student
At-Risk Referral. The full design is in docs/plan.md. Read it before any task.

## How to build
- Build the app with ServiceNow Fluent (.now.ts files) and the ServiceNow SDK (now-sdk).
- Scope name: gabay. Use the scope prefix the SDK generates for all table and role names.
- Work in phases. Only build what the current prompt asks for. Do not jump ahead.
- Always run the build before deploying. Deploy with the "pdi" auth alias.
- If a Fluent API does not support something (complex flows, UI Builder workspaces,
  dashboards), stop and tell me. Then give click-by-click steps for the ServiceNow UI instead.
- Use only fake seed data. Never real student records.

## Security
- Never put passwords, API keys, or tokens in code or in chat output.
- The LLM API key lives in an encrypted system property that I set manually in the PDI.
- Never run `now-sdk auth` yourself. I handle authentication.

## After every phase
1. List every file and record created or changed.
2. Explain what each piece does in plain language, as if I am presenting it in Q&A.
3. Tell me exactly what to check in the PDI to confirm it worked.
4. Remind me to commit to git.
