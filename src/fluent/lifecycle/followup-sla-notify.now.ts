import '@servicenow/sdk/global'
import { Record, Sla, BusinessRule, EmailNotification, ScheduledScript } from '@servicenow/sdk/core'

// Phase 6 step 2: follow-up timing, adviser-review SLA with escalation, and the 5 notifications.
// Outgoing email is off on the PDI (glide.email.smtp.active = false): notifications are written to the
// email log (System Logs > Emails) but not sent. Emails carry no student names or IDs; they link to
// the record, where ACLs decide what each person may see.

// ---------- follow-up timing ----------
// x_2252533_gabay.followup_minutes (10080 = 7 days) is read by GabayLifecycle.nextFollowUp() when a
// referral is sent and after each reminder. It is NOT shipped with the app, like the Gemini API key:
// scripts/create-followup-property.js creates it once, so a redeploy never resets a demo value such
// as 2. If the property is missing, nextFollowUp() falls back to 10080.

// ---------- events (scope + suffix must stay within 40 characters) ----------
export const followupReminderEvent = Record({
    $id: Now.ID['event_followup_reminder'],
    table: 'sysevent_register',
    data: {
        suffix: 'followup.reminder',
        event_name: 'x_2252533_gabay.followup.reminder',
        table: 'x_2252533_gabay_referral',
        fired_by: 'Flow "GABAY - Referral follow-up" when a sent referral is still open at its follow-up time',
        description: 'Remind the counselor to update an open referral.',
    },
})

Record({
    $id: Now.ID['event_check_in_due'], table: 'sysevent_register',
    data: { event_name: 'x_2252533_gabay.checkin.due', suffix: 'checkin.due', table: 'x_2252533_gabay_referral',
        description: 'A scheduled counselor check-in has reached its due time.' },
})

ScheduledScript({
    $id: Now.ID['job_due_check_ins'], name: 'GABAY - Remind counselors of due check-ins', active: true,
    frequency: 'periodically', executionInterval: { minutes: 15 }, executionStart: '2026-12-02 00:00:00', timeZone: 'Asia/Manila',
    script: 'new x_2252533_gabay.GabayLifecycle().remindDueCheckIns();',
})

EmailNotification({
    $id: Now.ID['notif_check_in_due'], table: 'x_2252533_gabay_referral', name: 'GABAY - Scheduled check-in due', active: true,
    triggerConditions: { generationType: 'event', eventName: 'x_2252533_gabay.checkin.due', condition: 'active=true^next_check_in_onISNOTEMPTY' },
    recipientDetails: { recipientFields: ['assigned_to'], sendToCreator: false },
    emailContent: { subject: 'GABAY: check-in due for ${number}', messageHtml: '<p>A saved check-in is due. Open ${URI_REF} to record what happened or reschedule.</p>' },
})
Record({
    $id: Now.ID['event_referral_outcome'],
    table: 'sysevent_register',
    data: {
        suffix: 'referral.outcome',
        event_name: 'x_2252533_gabay.referral.outcome',
        table: 'x_2252533_gabay_referral',
        fired_by: 'Business rule "GABAY - Notify adviser of referral outcome" (parm1 = adviser sys_id, parm2 = outcome)',
        description: 'A counselor recorded a referral outcome.',
    },
})
Record({
    $id: Now.ID['event_review_breached'],
    table: 'sysevent_register',
    data: {
        suffix: 'review.breached',
        event_name: 'x_2252533_gabay.review.breached',
        table: 'x_2252533_gabay_at_risk_case',
        fired_by: 'Business rule "GABAY - Escalate adviser review breach" on task_sla (parm1 = program, parm2 = adviser name)',
        description: 'An At-Risk Case was not reviewed within 3 business days.',
    },
})

// ---------- escalation group (members are added by scripts/setup-program-heads-group.js) ----------
export const programHeadsGroup = Record({
    $id: Now.ID['group_program_heads'],
    table: 'sys_user_group',
    data: {
        name: 'GABAY Program Heads',
        description: 'Receives GABAY escalations when an adviser has not reviewed a case within 3 business days.',
        active: true,
    },
})

export const intakeGroup = Record({
    $id: Now.ID['group_gabay_intake'], table: 'sys_user_group',
    data: { name: 'GABAY Intake', description: 'Triages GABAY cases without a named adviser.', active: true },
})

Record({
    $id: Now.ID['event_portal_concern_received'], table: 'sysevent_register',
    data: { event_name: 'x_2252533_gabay.concern.received', suffix: 'concern.received',
        table: 'x_2252533_gabay_at_risk_case', description: 'A new portal submission needs acknowledgement.' },
})

EmailNotification({
    $id: Now.ID['notif_portal_concern_received'], table: 'x_2252533_gabay_at_risk_case',
    name: 'GABAY - Notify adviser of portal concern', active: true,
    triggerConditions: { generationType: 'event', eventName: 'x_2252533_gabay.concern.received', condition: 'assigned_toISNOTEMPTY' },
    recipientDetails: { recipientFields: ['assigned_to'], sendToCreator: false },
    emailContent: { subject: 'GABAY: case ${number} has a new submission', messageHtml: '<p>Review the new submission on ${URI_REF} and acknowledge it.</p>' },
})

EmailNotification({
    $id: Now.ID['notif_portal_triage_needed'], table: 'x_2252533_gabay_at_risk_case',
    name: 'GABAY - Notify intake of unassigned portal concern', active: true,
    triggerConditions: { generationType: 'event', eventName: 'x_2252533_gabay.concern.received', condition: 'assigned_toISEMPTY' },
    recipientDetails: { recipientGroups: [intakeGroup], sendToCreator: false },
    emailContent: { subject: 'GABAY: case ${number} needs an adviser', messageHtml: '<p>Assign an adviser and review the new submission on ${URI_REF}.</p>' },
})

// ---------- SLA: adviser review within 3 business days ----------
// "8-5 weekdays excluding holidays" has 9 working hours a day, so 3 business days = 27 schedule hours.
Sla({
    $id: Now.ID['sla_adviser_review'],
    name: 'GABAY - Adviser review: 3 business days',
    table: 'x_2252533_gabay_at_risk_case',
    type: 'SLA',
    target: 'response',
    duration: Duration({ hours: 27 }),
    schedule: '090eecae0a0a0b260077e1dfa71da828',
    conditions: {
        start: 'active=true^adviser_decisionISEMPTY',
        stop: 'adviser_decisionISNOTEMPTY^ORactive=false',
    },
})

BusinessRule({
    $id: Now.ID['br_sla_breach_escalate'],
    name: 'GABAY - Escalate adviser review breach',
    table: 'task_sla',
    when: 'after',
    action: ['update'],
    filterCondition: 'has_breached=true^has_breachedVALCHANGES^task.sys_class_name=x_2252533_gabay_at_risk_case',
    order: 200,
    active: true,
    script: `(function executeRule(current, previous) {
    new x_2252533_gabay.GabayLifecycle().escalateBreach(current);
})(current, previous);`,
})

BusinessRule({
    $id: Now.ID['br_referral_outcome_notify'],
    name: 'GABAY - Notify adviser of referral outcome',
    table: 'x_2252533_gabay_referral',
    when: 'after',
    action: ['update'],
    filterCondition: 'outcomeVALCHANGES^outcomeISNOTEMPTY',
    order: 300,
    active: true,
    script: `(function executeRule(current, previous) {
    new x_2252533_gabay.GabayLifecycle().notifyOutcome(current);
})(current, previous);`,
})

// ---------- the 5 notifications ----------
// 1. Adviser: case ready for review (once the AI summary or the template is in place)
EmailNotification({
    $id: Now.ID['notif_case_ready'],
    table: 'x_2252533_gabay_at_risk_case',
    name: 'GABAY - Case ready for adviser review',
    active: true,
    triggerConditions: {
        onRecordUpdate: true,
        condition: 'ai_statusVALCHANGES^ai_statusINgenerated,fallback^active=true^adviser_decisionISEMPTY',
    },
    recipientDetails: { recipientFields: ['assigned_to'], sendToCreator: false },
    emailContent: {
        subject: 'GABAY: case ${number} is ready for your review',
        messageHtml: '<p>An At-Risk Case assigned to you is ready for review (risk ${risk_level}, priority ${priority}).</p><p>Please review it and record your decision within 3 business days.</p><p>${URI_REF}</p><p style="color:#666">GABAY. This email has no student details on purpose; open the link to see the record.</p>',
    },
})

// 2. Counselor: referral sent to you
EmailNotification({
    $id: Now.ID['notif_referral_sent'],
    table: 'x_2252533_gabay_referral',
    name: 'GABAY - Referral sent to counselor',
    active: true,
    triggerConditions: { onRecordUpdate: true, condition: 'sent_onVALCHANGES^sent_onISNOTEMPTY' },
    recipientDetails: { recipientFields: ['assigned_to'], sendToCreator: false },
    emailContent: {
        subject: 'GABAY: new referral ${number} for ${service}',
        messageHtml: '<p>An adviser has sent you referral ${number} for ${service}.</p><p>Please read the note, schedule an initial session, and record the outcome.</p><p>${URI_REF}</p><p style="color:#666">GABAY. This email has no student details on purpose; open the link to see the record.</p>',
    },
})

// 3. Counselor: follow-up reminder (fired by the follow-up flow)
EmailNotification({
    $id: Now.ID['notif_followup_reminder'],
    table: 'x_2252533_gabay_referral',
    name: 'GABAY - Referral follow-up reminder',
    active: true,
    triggerConditions: { generationType: 'event', eventName: 'x_2252533_gabay.followup.reminder' },
    recipientDetails: { recipientFields: ['assigned_to'], sendToCreator: false },
    emailContent: {
        subject: 'GABAY reminder: referral ${number} has no final outcome yet',
        messageHtml: '<p>Referral ${number} for ${service} is still open (outcome: ${outcome}).</p><p>Please update the outcome or add outcome notes.</p><p>${URI_REF}</p><p style="color:#666">GABAY. This email has no student details on purpose; open the link to see the record.</p>',
    },
})

// 4. Adviser: a referral outcome was recorded
EmailNotification({
    $id: Now.ID['notif_referral_outcome'],
    table: 'x_2252533_gabay_referral',
    name: 'GABAY - Referral outcome recorded',
    active: true,
    triggerConditions: { generationType: 'event', eventName: 'x_2252533_gabay.referral.outcome' },
    recipientDetails: { eventParm1WithRecipient: true, sendToCreator: false },
    emailContent: {
        subject: 'GABAY: referral ${number} outcome is ${event.parm2}',
        messageHtml: '<p>The counselor recorded the outcome <b>${event.parm2}</b> on referral ${number} (${service}).</p><p>Declined and no-show referrals leave the case open for your next step.</p><p>${URI_REF}</p><p style="color:#666">GABAY. This email has no student details on purpose; open the link to see the record.</p>',
    },
})

// 5. Program heads: adviser review SLA breached
EmailNotification({
    $id: Now.ID['notif_review_breached'],
    table: 'x_2252533_gabay_at_risk_case',
    name: 'GABAY - Adviser review overdue (escalation)',
    active: true,
    triggerConditions: { generationType: 'event', eventName: 'x_2252533_gabay.review.breached' },
    recipientDetails: { recipientGroups: [programHeadsGroup], sendToCreator: false },
    emailContent: {
        subject: 'GABAY escalation: case ${number} not reviewed within 3 business days',
        messageHtml: '<p>An At-Risk Case in <b>${event.parm1}</b> has not been reviewed within 3 business days.</p><p>Case: ${number}. Assigned adviser: ${event.parm2}. Priority: ${priority}.</p><p>Please follow up with the adviser. Program heads see program-level data only, so no student details are included.</p>',
        importance: 'high',
    },
})
