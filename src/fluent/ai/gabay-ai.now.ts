import '@servicenow/sdk/global'
import { ScriptInclude, ScheduledScript, UiAction, BusinessRule, Property } from '@servicenow/sdk/core'
import { gabay_admin } from '../security/roles.now'

// AI features #1 (case evidence summary) and #2 (support recommendations), one Gemini call per case.
ScriptInclude({
    $id: Now.ID['si_gabay_ai'],
    name: 'GabayAI',
    apiName: 'x_2252533_gabay.GabayAI',
    accessibleFrom: 'package_private',
    active: true,
    description: 'Pseudonymizes a case, calls Gemini for a summary and grounded service recommendations, validates the JSON, logs to AI Log, and falls back to a rule-based template.',
    script: Now.include('../../server/ai/GabayAI.server.js'),
})

// Non-secret settings. The API key is NOT here: it is an encrypted property created once by
// scripts/create-ai-key-property.js, so a redeploy can never reset the key pasted in the PDI.
Property({
    $id: Now.ID['prop_gemini_endpoint'],
    name: 'x_2252533_gabay.gemini.endpoint',
    type: 'string',
    value: 'https://generativelanguage.googleapis.com/v1beta/interactions',
    description: 'Gemini Interactions API endpoint used by GabayAI.',
    roles: { read: [gabay_admin], write: [gabay_admin] },
})
Property({
    $id: Now.ID['prop_gemini_model'],
    name: 'x_2252533_gabay.gemini.model',
    type: 'string',
    // Tried in order; on 429/503 GabayAI moves to the next. Each model has its own free-tier quota.
    // 3.6 first: 3.8 Flash returned 503 "high demand" on 2026-11-28.
    value: 'gemini-3.6-flash,gemini-3.8-flash,gemini-3.5-flash-lite',
    description: 'Comma-separated Gemini model IDs, tried in order. On HTTP 429 or 503 GabayAI tries the next one.',
    roles: { read: [gabay_admin], write: [gabay_admin] },
})
Property({
    $id: Now.ID['prop_gemini_thinking'],
    name: 'x_2252533_gabay.gemini.thinking_level',
    type: 'string',
    value: 'low',
    description: 'generation_config.thinking_level (gemini-3.8-flash supports low, medium, high).',
    roles: { read: [gabay_admin], write: [gabay_admin] },
})
Property({
    $id: Now.ID['prop_gemini_max_tokens'],
    name: 'x_2252533_gabay.gemini.max_output_tokens',
    type: 'integer',
    value: 2048,
    description: 'generation_config.max_output_tokens for GabayAI calls.',
    roles: { read: [gabay_admin], write: [gabay_admin] },
})
Property({
    $id: Now.ID['prop_gemini_timeout'],
    name: 'x_2252533_gabay.gemini.timeout_ms',
    type: 'integer',
    value: 60000,
    description: 'HTTP timeout for Gemini calls in milliseconds (free-tier calls measured at about 27 s).',
    roles: { read: [gabay_admin], write: [gabay_admin] },
})
Property({
    $id: Now.ID['prop_gemini_api_revision'],
    name: 'x_2252533_gabay.gemini.api_revision',
    type: 'string',
    value: '2026-05-20',
    description: 'Optional Api-Revision header sent to Gemini. Leave empty to omit the header.',
    roles: { read: [gabay_admin], write: [gabay_admin] },
})

// A single new case (e.g. created by hand) is summarized right away. Bulk creation is left to the worker.
BusinessRule({
    $id: Now.ID['br_case_ai_on_insert'],
    name: 'GABAY - AI summary on case create',
    table: 'x_2252533_gabay_at_risk_case',
    when: 'async',
    action: ['insert'],
    filterCondition: 'ai_status=pending',
    order: 100,
    active: true,
    script: `(function executeRule(current, previous) {
    new x_2252533_gabay.GabayAI().onCaseCreated(current.getUniqueValue());
})(current, previous);`,
})

// Throttled queue worker: every minute, summarize pending cases within the rate budget.
// Activated 2026-11-28 after Juan's case was approved. Off again for the Phase 8 verification run (summaries
// are generated in controlled batches by scripts/ai-batch.mjs); set back to true in Phase 8 step 3.
ScheduledScript({
    $id: Now.ID['job_ai_queue_worker'],
    name: 'GABAY - AI queue worker',
    active: false,
    frequency: 'periodically',
    executionInterval: { minutes: 1 },
    executionStart: '2026-11-28 00:00:00',
    timeZone: 'Asia/Manila',
    script: `new x_2252533_gabay.GabayAI().processQueue();`,
})

// Admin button on the case form: (re)generate now, or queue it if the rate budget is used up.
UiAction({
    $id: Now.ID['ua_generate_ai_summary'],
    table: 'x_2252533_gabay_at_risk_case',
    name: 'Generate AI summary',
    actionName: 'gabay_generate_ai_summary',
    hint: 'Call Gemini for this case now (or queue it if the per-minute limit is reached)',
    active: true,
    roles: [gabay_admin],
    showUpdate: true,
    form: { showButton: true, style: 'primary-ai' },
    script: `var r = new x_2252533_gabay.GabayAI().run('case_summary', current.getUniqueValue(), { force: true });
if (r.status === 'generated') gs.addInfoMessage('AI summary generated. Review before use.');
else if (r.status === 'queued' || r.status === 'retry') gs.addInfoMessage('Queued: ' + r.message);
else if (r.status === 'skipped') gs.addInfoMessage('Not started: ' + r.message);
else gs.addErrorMessage('Rule-based summary used: ' + r.message);
action.setRedirectURL(current);`,
    order: 100,
})
