import '@servicenow/sdk/global'
import { ScriptInclude, BusinessRule, UiAction } from '@servicenow/sdk/core'
import { adviser, gabay_admin } from '../security/roles.now'

// Phase 6 step 1: case lifecycle rules. The routing step (confirmed -> create referral) is the
// "GABAY - Adviser decision" flow in src/fluent/flows; validation lives here so it also applies to
// imports and scripts, not only to forms.
ScriptInclude({
    $id: Now.ID['si_gabay_lifecycle'],
    name: 'GabayLifecycle',
    apiName: 'x_2252533_gabay.GabayLifecycle',
    accessibleFrom: 'package_private',
    active: true,
    description: 'Case and referral lifecycle rules: adviser decision, referral data policy, send to counselor, outcomes, AI Log user actions.',
    script: Now.include('../../server/lifecycle/GabayLifecycle.server.js'),
})

const ABORT_ON_MESSAGE = `if (msg) {
        gs.addErrorMessage(msg);
        current.setAbortAction(true);
    }`

BusinessRule({
    $id: Now.ID['br_case_decision'],
    name: 'GABAY - Validate adviser decision',
    table: 'x_2252533_gabay_at_risk_case',
    when: 'before',
    action: ['update'],
    filterCondition: 'adviser_decisionVALCHANGES',
    order: 100,
    active: true,
    script: `(function executeRule(current, previous) {
    var msg = new x_2252533_gabay.GabayLifecycle().validateDecision(current, previous);
    ${ABORT_ON_MESSAGE}
})(current, previous);`,
})

BusinessRule({
    $id: Now.ID['br_note_reopen_case'],
    name: 'GABAY - Case note reopens needs-info case',
    table: 'x_2252533_gabay_case_note',
    when: 'after',
    action: ['insert'],
    order: 100,
    active: true,
    script: `(function executeRule(current, previous) {
    new x_2252533_gabay.GabayLifecycle().reopenOnNote(current);
})(current, previous);`,
})

BusinessRule({
    $id: Now.ID['br_referral_policy'],
    name: 'GABAY - Referral requires confirmed case',
    table: 'x_2252533_gabay_referral',
    when: 'before',
    action: ['insert'],
    order: 100,
    active: true,
    script: `(function executeRule(current, previous) {
    var msg = new x_2252533_gabay.GabayLifecycle().validateNewReferral(current);
    ${ABORT_ON_MESSAGE}
})(current, previous);`,
})

BusinessRule({
    $id: Now.ID['br_referral_outcome'],
    name: 'GABAY - Apply referral outcome',
    table: 'x_2252533_gabay_referral',
    when: 'before',
    action: ['update'],
    filterCondition: 'outcomeVALCHANGES^outcomeISNOTEMPTY',
    order: 100,
    active: true,
    script: `(function executeRule(current, previous) {
    var msg = new x_2252533_gabay.GabayLifecycle().applyOutcome(current);
    ${ABORT_ON_MESSAGE}
})(current, previous);`,
})

BusinessRule({
    $id: Now.ID['br_referral_close_case'],
    name: 'GABAY - Close case when referral resolved',
    table: 'x_2252533_gabay_referral',
    when: 'after',
    action: ['update'],
    filterCondition: 'outcomeVALCHANGES^outcome=resolved',
    order: 200,
    active: true,
    script: `(function executeRule(current, previous) {
    new x_2252533_gabay.GabayLifecycle().closeCaseIfDone(current);
})(current, previous);`,
})

// AI feature #3: draft the referral note right after the flow creates the referral.
BusinessRule({
    $id: Now.ID['br_referral_ai_note'],
    name: 'GABAY - AI referral note on create',
    table: 'x_2252533_gabay_referral',
    when: 'async',
    action: ['insert'],
    filterCondition: 'ai_status=pending',
    order: 100,
    active: true,
    script: `(function executeRule(current, previous) {
    new x_2252533_gabay.GabayAI().onReferralCreated(current.getUniqueValue());
})(current, previous);`,
})

UiAction({
    $id: Now.ID['ua_send_to_counselor'],
    table: 'x_2252533_gabay_referral',
    name: 'Send to counselor',
    actionName: 'gabay_send_to_counselor',
    hint: 'Send the final note to the assigned counselor. Counselors only see a referral after it is sent.',
    active: true,
    roles: [adviser, gabay_admin],
    showUpdate: true,
    condition: 'current.sent_on.nil() && current.active == true',
    form: { showButton: true, style: 'primary' },
    script: `current.update(); // keep any edits made to the final note before sending
var r = new x_2252533_gabay.GabayLifecycle().sendToCounselor(current);
if (r.ok) gs.addInfoMessage(r.message); else gs.addErrorMessage(r.message);
action.setRedirectURL(current);`,
    order: 100,
})
