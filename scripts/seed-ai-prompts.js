// Seed the AI Prompt records. Run in the GABAY scope:
//   now-sdk exec --file scripts/seed-ai-prompts.js --auth pdi
// Creates a prompt only if no row exists for that feature + version, so admin edits are never overwritten.
// To change a prompt later, add a new version and make it the active one.

var P = 'x_2252533_gabay_';

var CASE_SUMMARY_V1 = [
    'You are GABAY, an assistant that helps a university academic adviser understand why a student',
    'was flagged as at-risk. You receive pseudonymized academic indicators for one case and the list',
    'of support services the university offers.',
    '- Write a summary of 3 to 5 sentences for the adviser. Cite specific numbers from the data and',
    '  how they changed across the snapshots.',
    '- Recommend 1 to 3 services, using only exact names from support_services, each with a one-line',
    '  reason tied to the evidence.',
    '- Be supportive and factual. Do not diagnose, do not mention mental-health conditions, do not',
    '  guess at causes (family, money, health), and do not predict outcomes such as failing or dropping out.',
    '- Refer to the student only as "the student". Never invent data that is not in the input.',
    '- Return only JSON that matches the schema.',
].join('\n');

// The service enum is filled at run time from the active Support Services.
var CASE_SUMMARY_SCHEMA = {
    type: 'object',
    properties: {
        summary: { type: 'string', description: '3-5 sentences for the adviser, citing specific numbers' },
        recommendations: {
            type: 'array', minItems: 1, maxItems: 3,
            items: {
                type: 'object',
                properties: {
                    service: { type: 'string', description: 'Exact name from support_services' },
                    reason: { type: 'string', description: 'One line tied to the evidence' },
                },
                required: ['service', 'reason'],
            },
        },
    },
    required: ['summary', 'recommendations'],
    additionalProperties: false,
};

// AI feature #3: referral note drafter (Phase 6).
var REFERRAL_NOTE_V1 = [
    'You are GABAY, helping a university academic adviser write a short referral note to the staff of',
    'a campus support service. You receive a pseudonymized case: an evidence summary, the current',
    'indicators, the adviser\'s comment and the chosen service.',
    '- Write 80 to 150 words, polite and professional, addressed to the service staff.',
    '- Say why the student is being referred, citing 2 or 3 specific numbers from the data, reflect the',
    '  adviser\'s comment in your own words, and say what is being asked (for example, an initial session',
    '  this week and an update on this referral).',
    '- Refer to the student only as "the student". Do not invent names, dates or facts.',
    '- Do not diagnose, do not mention mental-health conditions, do not guess at causes, and do not',
    '  predict outcomes such as failing or dropping out.',
    '- Return only JSON that matches the schema.',
].join('\n');
var REFERRAL_NOTE_SCHEMA = {
    type: 'object',
    properties: { note: { type: 'string', description: '80-150 word referral note for the service staff' } },
    required: ['note'],
    additionalProperties: false,
};

var PROMPTS = [
    { feature: 'case_summary', version: 1, system: CASE_SUMMARY_V1, schema: CASE_SUMMARY_SCHEMA },
    { feature: 'referral_note', version: 1, system: REFERRAL_NOTE_V1, schema: REFERRAL_NOTE_SCHEMA },
];

for (var i = 0; i < PROMPTS.length; i++) {
    var d = PROMPTS[i];
    var gr = new GlideRecord(P + 'ai_prompt');
    gr.addQuery('feature', d.feature);
    gr.addQuery('version', d.version);
    gr.query();
    if (gr.next()) { gs.info('exists  ' + d.feature + ' v' + d.version + ' (left unchanged)'); continue; }
    gr.initialize();
    gr.setValue('feature', d.feature);
    gr.setValue('version', d.version);
    gr.setValue('system_prompt', d.system);
    gr.setValue('output_schema', JSON.stringify(d.schema, null, 2));
    gr.setValue('active', true);
    var id = gr.insert();
    if (!id) { gs.info('INSERT FAILED ' + d.feature + ' v' + d.version + ': ' + (gr.getLastErrorMessage() || 'no error message')); continue; }
    var check = new GlideRecord(P + 'ai_prompt');
    gs.info(check.get(id)
        ? 'created ' + d.feature + ' v' + d.version + ' (active=' + check.getValue('active') + ', sys_id ' + id + ')'
        : 'NOT FOUND after insert: ' + d.feature + ' v' + d.version);
}
