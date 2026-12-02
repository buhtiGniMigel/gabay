import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'
import { adviser, counselor, gabay_admin } from './roles.now'

// ACLs for the case process: At-Risk Case, Referral, Case Note.
// - Adviser: cases, referrals and notes for their own advisees.
// - Counselor: referrals assigned to them, and case notes marked "Shared with counselor"
//   on cases where they hold a referral. Never the case itself, never adviser-only notes.
// - AI fields are read-only to everyone except GABAY admin; system scripts write them.
// Case and Referral extend Task, so a few Task field ACLs (work_notes, assigned_to) that
// require 'itil' are overridden here with table-specific field ACLs.

const ADVISER_VIA_STUDENT = "answer = String(current.student.adviser) == gs.getUserID();"
const ADVISER_VIA_CASE = "answer = String(current.at_risk_case.student.adviser) == gs.getUserID();"
// Counselors only see a referral once the adviser has sent it (drafts stay with the adviser).
const COUNSELOR_ASSIGNED = "answer = String(current.assigned_to) == gs.getUserID() && !current.sent_on.nil();"
const COUNSELOR_SHARED_NOTE = `
answer = false;
if (String(current.visibility) == 'shared') {
    var ref = new GlideRecord('x_2252533_gabay_referral');
    ref.addQuery('at_risk_case', current.getValue('at_risk_case'));
    ref.addQuery('assigned_to', gs.getUserID());
    ref.addNotNullQuery('sent_on');
    ref.setLimit(1);
    ref.query();
    answer = ref.hasNext();
}`

// ---------- At-Risk Case ----------
const T_CASE = 'x_2252533_gabay_at_risk_case'
Acl({ $id: Now.ID['acl_case_read_admin'], type: 'record', table: T_CASE, operation: 'read', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_case_read_adviser'], type: 'record', table: T_CASE, operation: 'read', roles: [adviser], script: ADVISER_VIA_STUDENT, description: 'Adviser reads cases of own advisees' })
Acl({ $id: Now.ID['acl_case_read_fields'], type: 'record', table: T_CASE, field: '*', operation: 'read', roles: [gabay_admin, adviser] })
Acl({ $id: Now.ID['acl_case_write_admin'], type: 'record', table: T_CASE, operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_case_write_adviser'], type: 'record', table: T_CASE, operation: 'write', roles: [adviser], script: ADVISER_VIA_STUDENT, description: 'Adviser updates cases of own advisees' })
Acl({ $id: Now.ID['acl_case_write_fields'], type: 'record', table: T_CASE, field: '*', operation: 'write', roles: [gabay_admin, adviser] })
Acl({ $id: Now.ID['acl_case_course_evidence_write'], type: 'record', table: T_CASE, field: 'course_evidence_coverage', operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_case_create'], type: 'record', table: T_CASE, operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_case_create_fields'], type: 'record', table: T_CASE, field: '*', operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_case_delete'], type: 'record', table: T_CASE, operation: 'delete', roles: [gabay_admin] })
// Task field ACLs require itil; grant GABAY roles on this table instead
Acl({ $id: Now.ID['acl_case_work_notes_read'], type: 'record', table: T_CASE, field: 'work_notes', operation: 'read', roles: [gabay_admin, adviser] })
Acl({ $id: Now.ID['acl_case_work_notes_write'], type: 'record', table: T_CASE, field: 'work_notes', operation: 'write', roles: [gabay_admin, adviser] })
Acl({ $id: Now.ID['acl_case_journal_read'], type: 'record', table: T_CASE, field: 'comments_and_work_notes', operation: 'read', roles: [gabay_admin, adviser] })
// AI output is read-only for advisers (they accept/edit through UI actions in a later phase)
Acl({ $id: Now.ID['acl_case_ai_summary_write'], type: 'record', table: T_CASE, field: 'ai_summary', operation: 'write', roles: [gabay_admin], description: 'AI field: read-only except GABAY admin and system' })
Acl({ $id: Now.ID['acl_case_ai_recs_write'], type: 'record', table: T_CASE, field: 'ai_recommendations', operation: 'write', roles: [gabay_admin], description: 'AI field: read-only except GABAY admin and system' })
// Phase 7b: set by the decision rule only, so review-time stats can't be edited by hand
Acl({ $id: Now.ID['acl_case_decided_on_write'], type: 'record', table: T_CASE, field: 'decided_on', operation: 'write', roles: [gabay_admin], description: 'Decision time: read-only except GABAY admin and system' })
Acl({ $id: Now.ID['acl_case_ai_status_write'], type: 'record', table: T_CASE, field: 'ai_status', operation: 'write', roles: [gabay_admin], description: 'AI field: read-only except GABAY admin and system' })
// Phase 8 AI lock fields: written by GabayAI only (also read-only in the dictionary)
Acl({ $id: Now.ID['acl_case_ai_lock_token_write'], type: 'record', table: T_CASE, field: 'ai_lock_token', operation: 'write', roles: [gabay_admin], description: 'AI lock field: set by GabayAI only' })
Acl({ $id: Now.ID['acl_case_ai_locked_on_write'], type: 'record', table: T_CASE, field: 'ai_locked_on', operation: 'write', roles: [gabay_admin], description: 'AI lock field: set by GabayAI only' })
Acl({ $id: Now.ID['acl_case_ai_busy_attempts_write'], type: 'record', table: T_CASE, field: 'ai_busy_attempts', operation: 'write', roles: [gabay_admin], description: 'AI lock field: set by GabayAI only' })

// ---------- Referral ----------
const T_REF = 'x_2252533_gabay_referral'
Acl({ $id: Now.ID['acl_ref_read_admin'], type: 'record', table: T_REF, operation: 'read', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_ref_read_adviser'], type: 'record', table: T_REF, operation: 'read', roles: [adviser], script: ADVISER_VIA_CASE, description: 'Adviser reads referrals on own cases' })
Acl({ $id: Now.ID['acl_ref_read_counselor'], type: 'record', table: T_REF, operation: 'read', roles: [counselor], script: COUNSELOR_ASSIGNED, description: 'Counselor reads referrals assigned to them' })
Acl({ $id: Now.ID['acl_ref_read_fields'], type: 'record', table: T_REF, field: '*', operation: 'read', roles: [gabay_admin, adviser, counselor] })
Acl({ $id: Now.ID['acl_ref_write_admin'], type: 'record', table: T_REF, operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_ref_write_adviser'], type: 'record', table: T_REF, operation: 'write', roles: [adviser], script: ADVISER_VIA_CASE, description: 'Adviser updates referrals on own cases' })
Acl({ $id: Now.ID['acl_ref_write_counselor'], type: 'record', table: T_REF, operation: 'write', roles: [counselor], script: COUNSELOR_ASSIGNED, description: 'Counselor updates referrals assigned to them' })
Acl({ $id: Now.ID['acl_ref_write_fields'], type: 'record', table: T_REF, field: '*', operation: 'write', roles: [gabay_admin, adviser, counselor] })
Acl({ $id: Now.ID['acl_ref_create'], type: 'record', table: T_REF, operation: 'create', roles: [gabay_admin, adviser] })
Acl({ $id: Now.ID['acl_ref_create_fields'], type: 'record', table: T_REF, field: '*', operation: 'create', roles: [gabay_admin, adviser] })
Acl({ $id: Now.ID['acl_ref_delete'], type: 'record', table: T_REF, operation: 'delete', roles: [gabay_admin] })
// Fields only the adviser side may change (counselor logs outcome, not the handoff itself)
Acl({ $id: Now.ID['acl_ref_case_write'], type: 'record', table: T_REF, field: 'at_risk_case', operation: 'write', roles: [gabay_admin, adviser] })
Acl({ $id: Now.ID['acl_ref_service_write'], type: 'record', table: T_REF, field: 'service', operation: 'write', roles: [gabay_admin, adviser] })
Acl({ $id: Now.ID['acl_ref_final_note_write'], type: 'record', table: T_REF, field: 'final_note', operation: 'write', roles: [gabay_admin, adviser] })
Acl({ $id: Now.ID['acl_ref_outcome_correction_write'], type: 'record', table: T_REF, field: 'outcome_correction_reason', operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_ref_first_contact_write'], type: 'record', table: T_REF, field: 'first_contact_on', operation: 'write', roles: [gabay_admin, counselor] })
Acl({ $id: Now.ID['acl_ref_intervention_time_write'], type: 'record', table: T_REF, field: 'intervention_delivered_on', operation: 'write', roles: [gabay_admin, counselor] })
Acl({ $id: Now.ID['acl_ref_intervention_summary_write'], type: 'record', table: T_REF, field: 'intervention_summary', operation: 'write', roles: [gabay_admin, counselor] })
Acl({ $id: Now.ID['acl_ref_next_check_in_write'], type: 'record', table: T_REF, field: 'next_check_in_on', operation: 'write', roles: [gabay_admin, counselor] })
Acl({ $id: Now.ID['acl_ref_share_check_in_write'], type: 'record', table: T_REF, field: 'share_next_check_in', operation: 'write', roles: [gabay_admin, counselor] })
Acl({ $id: Now.ID['acl_ref_acknowledged_write'], type: 'record', table: T_REF, field: 'referral_acknowledged_on', operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_ref_check_in_reminder_write'], type: 'record', table: T_REF, field: 'check_in_reminder_claim', operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_ref_check_in_result_write'], type: 'record', table: T_REF, field: 'check_in_result', operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_ref_resolution_basis_write'], type: 'record', table: T_REF, field: 'resolution_basis', operation: 'write', roles: [gabay_admin, counselor] })
Acl({ $id: Now.ID['acl_ref_assigned_to_write'], type: 'record', table: T_REF, field: 'assigned_to', operation: 'write', roles: [gabay_admin, adviser] })
Acl({ $id: Now.ID['acl_ref_ai_draft_write'], type: 'record', table: T_REF, field: 'ai_draft_note', operation: 'write', roles: [gabay_admin], description: 'AI field: read-only except GABAY admin and system' })
Acl({ $id: Now.ID['acl_ref_ai_status_write'], type: 'record', table: T_REF, field: 'ai_status', operation: 'write', roles: [gabay_admin], description: 'AI field: read-only except GABAY admin and system' })
Acl({ $id: Now.ID['acl_ref_sent_on_write'], type: 'record', table: T_REF, field: 'sent_on', operation: 'write', roles: [gabay_admin], description: 'Set only by the Send to counselor action' })
// Task field ACLs require itil; grant GABAY roles on this table instead
Acl({ $id: Now.ID['acl_ref_work_notes_read'], type: 'record', table: T_REF, field: 'work_notes', operation: 'read', roles: [gabay_admin, adviser, counselor] })
Acl({ $id: Now.ID['acl_ref_work_notes_write'], type: 'record', table: T_REF, field: 'work_notes', operation: 'write', roles: [gabay_admin, adviser, counselor] })
Acl({ $id: Now.ID['acl_ref_journal_read'], type: 'record', table: T_REF, field: 'comments_and_work_notes', operation: 'read', roles: [gabay_admin, adviser, counselor] })

// ---------- Check-in timeline ----------
const T_CHECK_IN = 'x_2252533_gabay_check_in_event'
Acl({ $id: Now.ID['acl_check_in_event_read_admin'], type: 'record', table: T_CHECK_IN, operation: 'read', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_check_in_event_read_adviser'], type: 'record', table: T_CHECK_IN, operation: 'read', roles: [adviser],
    script: 'answer = String(current.referral.at_risk_case.student.adviser) === gs.getUserID();' })
Acl({ $id: Now.ID['acl_check_in_event_read_counselor'], type: 'record', table: T_CHECK_IN, operation: 'read', roles: [counselor],
    script: "answer = String(current.referral.assigned_to) === gs.getUserID() && !current.referral.sent_on.nil();" })
Acl({ $id: Now.ID['acl_check_in_event_read_fields'], type: 'record', table: T_CHECK_IN, field: '*', operation: 'read', roles: [gabay_admin, adviser, counselor] })
Acl({ $id: Now.ID['acl_check_in_event_no_create'], type: 'record', table: T_CHECK_IN, operation: 'create', script: 'answer = false;' })
Acl({ $id: Now.ID['acl_check_in_event_no_write'], type: 'record', table: T_CHECK_IN, operation: 'write', script: 'answer = false;' })
Acl({ $id: Now.ID['acl_check_in_event_no_delete'], type: 'record', table: T_CHECK_IN, operation: 'delete', script: 'answer = false;' })

// ---------- Case Note ----------
const T_NOTE = 'x_2252533_gabay_case_note'
Acl({ $id: Now.ID['acl_note_read_admin'], type: 'record', table: T_NOTE, operation: 'read', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_note_read_adviser'], type: 'record', table: T_NOTE, operation: 'read', roles: [adviser], script: ADVISER_VIA_CASE, description: 'Adviser reads notes on own cases' })
Acl({ $id: Now.ID['acl_note_read_counselor'], type: 'record', table: T_NOTE, operation: 'read', roles: [counselor], script: COUNSELOR_SHARED_NOTE, description: 'Counselor reads shared notes on cases where they hold a referral' })
Acl({ $id: Now.ID['acl_note_read_fields'], type: 'record', table: T_NOTE, field: '*', operation: 'read', roles: [gabay_admin, adviser, counselor] })
Acl({ $id: Now.ID['acl_note_write_admin'], type: 'record', table: T_NOTE, operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_note_write_adviser'], type: 'record', table: T_NOTE, operation: 'write', roles: [adviser], script: ADVISER_VIA_CASE, description: 'Adviser edits notes on own cases' })
Acl({ $id: Now.ID['acl_note_write_fields'], type: 'record', table: T_NOTE, field: '*', operation: 'write', roles: [gabay_admin, adviser] })
Acl({ $id: Now.ID['acl_note_create'], type: 'record', table: T_NOTE, operation: 'create', roles: [gabay_admin, adviser] })
Acl({ $id: Now.ID['acl_note_create_fields'], type: 'record', table: T_NOTE, field: '*', operation: 'create', roles: [gabay_admin, adviser] })
Acl({ $id: Now.ID['acl_note_delete'], type: 'record', table: T_NOTE, operation: 'delete', roles: [gabay_admin] })
