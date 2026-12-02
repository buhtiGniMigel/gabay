import '@servicenow/sdk/global'
import { ScriptInclude, BusinessRule, UiAction } from '@servicenow/sdk/core'
import { adviser, counselor, gabay_admin } from '../security/roles.now'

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
    $id: Now.ID['br_case_intake_metadata'], name: 'GABAY - Maintain case intake and identity',
    table: 'x_2252533_gabay_at_risk_case', when: 'before', action: ['insert', 'update'], order: 400, active: true,
    script: `(function executeRule(current, previous) {
    new x_2252533_gabay.GabayLifecycle().prepareCase(current);
})(current, previous);`,
})

BusinessRule({
    $id: Now.ID['br_portal_case_received'], name: 'GABAY - Notify on new portal intake',
    table: 'x_2252533_gabay_at_risk_case', when: 'after', action: ['insert'], active: true,
    filterCondition: 'sourceINfaculty,self',
    script: `gs.eventQueue('x_2252533_gabay.concern.received', current);`,
})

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
    $id: Now.ID['br_validate_summary_feedback'],
    name: 'GABAY - Validate summary feedback',
    table: 'x_2252533_gabay_at_risk_case',
    when: 'before',
    action: ['update'],
    filterCondition: 'summary_feedbackVALCHANGES^summary_feedbackISNOTEMPTY',
    order: 90,
    active: true,
    script: `(function executeRule(current, previous) {
    var lifecycle = new x_2252533_gabay.GabayLifecycle();
    var msg = lifecycle.canRecordSummaryFeedback(current) ? '' : 'Refresh the case and wait for the current summary before recording feedback.';
    ${ABORT_ON_MESSAGE}
})(current, previous);`,
})

BusinessRule({
    $id: Now.ID['br_summary_feedback'],
    name: 'GABAY - Record explicit summary feedback',
    table: 'x_2252533_gabay_at_risk_case',
    when: 'after',
    action: ['update'],
    filterCondition: 'summary_feedbackVALCHANGES^summary_feedbackISNOTEMPTY',
    order: 200,
    active: true,
    script: `(function executeRule(current, previous) {
    if (!new x_2252533_gabay.GabayLifecycle().recordSummaryFeedback(current)) {
        gs.addErrorMessage('Feedback could not be linked to a current summary. Refresh the case after the summary is ready.');
    }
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
    $id: Now.ID['br_referral_intervention'],
    name: 'GABAY - Validate intervention follow-through',
    table: 'x_2252533_gabay_referral',
    when: 'before',
    action: ['insert', 'update'],
    order: 90,
    active: true,
    script: `(function executeRule(current, previous) {
    var msg = new x_2252533_gabay.GabayLifecycle().validateIntervention(current, previous);
    ${ABORT_ON_MESSAGE}
    if (!msg && !current.next_check_in_on.nil() && current.next_check_in_on.changes()) current.setValue('check_in_result', '');
})(current, previous);`,
})

BusinessRule({
    $id: Now.ID['br_referral_check_in_history'], name: 'GABAY - Record check-in timeline',
    table: 'x_2252533_gabay_referral', when: 'after', action: ['update'], order: 250, active: true,
    filterCondition: 'next_check_in_onVALCHANGES^ORactiveVALCHANGES',
    script: 'new x_2252533_gabay.GabayLifecycle().recordCheckInChange(current, previous);',
})

BusinessRule({
    $id: Now.ID['br_referral_outcome'],
    name: 'GABAY - Apply referral outcome',
    table: 'x_2252533_gabay_referral',
    when: 'before',
    action: ['update'],
    filterCondition: 'outcomeVALCHANGES',
    order: 100,
    active: true,
    script: `(function executeRule(current, previous) {
    var msg = new x_2252533_gabay.GabayLifecycle().applyOutcome(current, previous);
    ${ABORT_ON_MESSAGE}
})(current, previous);`,
})

BusinessRule({
    $id: Now.ID['br_referral_created_status'], name: 'GABAY - Record successful referral creation',
    table: 'x_2252533_gabay_referral', when: 'after', action: ['insert'], active: true,
    script: `new x_2252533_gabay.GabayLifecycle().markReferralCreated(current);`,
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
    script: `var r = new x_2252533_gabay.GabayLifecycle().sendToCounselor(current);
if (r.ok) gs.addInfoMessage(r.message); else gs.addErrorMessage(r.message);
action.setRedirectURL(current);`,
    order: 100,
})

const CAN_ACT_ON_REFERRAL = 'current.active == true && !current.sent_on.nil() && current.canWrite()'

UiAction({
    $id: Now.ID['ua_acknowledge_referral'], table: 'x_2252533_gabay_referral', name: 'Acknowledge referral',
    actionName: 'gabay_acknowledge_referral', roles: [counselor, gabay_admin], active: true, showUpdate: true, form: { showButton: true },
    condition: `${CAN_ACT_ON_REFERRAL} && current.referral_acknowledged_on.nil()`,
    script: `var msg = new x_2252533_gabay.GabayLifecycle().recordCounselorAction(current, 'acknowledge');
if (msg) gs.addErrorMessage(msg); else gs.addInfoMessage('Referral acknowledged.');
action.setRedirectURL(current);`,
})

UiAction({
    $id: Now.ID['ua_complete_check_in'], table: 'x_2252533_gabay_referral', name: 'Complete check-in',
    actionName: 'gabay_complete_check_in', roles: [counselor, gabay_admin], active: true, showUpdate: true, form: { showButton: true },
    condition: `${CAN_ACT_ON_REFERRAL} && !current.next_check_in_on.nil()`,
    script: `var msg = new x_2252533_gabay.GabayLifecycle().recordCounselorAction(current, 'complete');
if (msg) gs.addErrorMessage(msg); else gs.addInfoMessage('Check-in completed.');
action.setRedirectURL(current);`,
})

UiAction({
    $id: Now.ID['ua_missed_check_in'], table: 'x_2252533_gabay_referral', name: 'Mark check-in missed',
    actionName: 'gabay_missed_check_in', roles: [counselor, gabay_admin], active: true, showUpdate: true, form: { showButton: true },
    condition: `${CAN_ACT_ON_REFERRAL} && !current.next_check_in_on.nil() && current.getValue('next_check_in_on') <= gs.nowDateTime()`,
    script: `var msg = new x_2252533_gabay.GabayLifecycle().recordCounselorAction(current, 'missed');
if (msg) gs.addErrorMessage(msg); else gs.addInfoMessage('Check-in marked missed.');
action.setRedirectURL(current);`,
})

UiAction({
    $id: Now.ID['ua_case_refer_again'],
    table: 'x_2252533_gabay_at_risk_case',
    name: 'Refer again',
    actionName: 'gabay_refer_again',
    hint: 'Choose a support service and enter a follow-up reason before creating another referral.',
    active: true,
    roles: [adviser, gabay_admin],
    showUpdate: true,
    condition: 'new x_2252533_gabay.GabayLifecycle().canFollowUp(current)',
    form: { showButton: true, style: 'primary' },
    script: `var r = new x_2252533_gabay.GabayLifecycle().followUpAfterReferral(current, false);
if (r.ok) gs.addInfoMessage(r.message); else gs.addErrorMessage(r.message);
action.setRedirectURL(r.referral || current);`,
    order: 105,
})

UiAction({
    $id: Now.ID['ua_case_close_after_referral'],
    table: 'x_2252533_gabay_at_risk_case',
    name: 'Close after follow-up',
    actionName: 'gabay_close_after_followup',
    hint: 'Close the case and record the closure reason after a declined or missed referral.',
    active: true,
    roles: [adviser, gabay_admin],
    showUpdate: true,
    condition: 'new x_2252533_gabay.GabayLifecycle().canFollowUp(current)',
    form: { showButton: true },
    script: `var r = new x_2252533_gabay.GabayLifecycle().followUpAfterReferral(current, true);
if (r.ok) gs.addInfoMessage(r.message); else gs.addErrorMessage(r.message);
action.setRedirectURL(current);`,
    order: 110,
})

UiAction({
    $id: Now.ID['ua_retry_initial_referral'], table: 'x_2252533_gabay_at_risk_case',
    name: 'Create missing referral', actionName: 'gabay_retry_initial_referral', active: true,
    roles: [adviser, gabay_admin], showUpdate: true,
    condition: 'new x_2252533_gabay.GabayLifecycle().canRetryInitialReferral(current)',
    form: { showButton: true }, order: 115,
    script: `var ref = new x_2252533_gabay.GabayLifecycle().retryInitialReferral(current);
if (ref) gs.addInfoMessage('Referral draft is ready.');
else gs.addErrorMessage('Could not create a referral. Ensure the case is confirmed and the selected service has an active GABAY counselor.');
action.setRedirectURL(ref || current);`,
})

UiAction({
    $id: Now.ID['ua_acknowledge_concern'], table: 'x_2252533_gabay_at_risk_case',
    name: 'Acknowledge latest concern', actionName: 'gabay_acknowledge_concern', active: true,
    roles: [adviser, gabay_admin], showUpdate: true,
    condition: "!current.concern_received_on.nil() && (current.getValue('concern_acknowledged_on') || '') < current.getValue('concern_received_on') && current.canWrite()",
    form: { showButton: true }, order: 120,
    script: `if (new x_2252533_gabay.GabayLifecycle().acknowledgeConcern(current)) gs.addInfoMessage('Latest concern acknowledged.');
else gs.addErrorMessage('Refresh the case before acknowledging its latest concern.');
action.setRedirectURL(current);`,
})
