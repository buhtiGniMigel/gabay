// GABAY case lifecycle rules (Phase 6, step 1). Called from business rules and UI actions.
//
// Case (At-Risk Case, extends Task)            Referral (extends Task)
//   adviser_decision = confirmed -> WIP (2)       created by the "Adviser decision" flow, Open (1)
//   adviser_decision = dismissed -> Closed        AI drafts the note; adviser edits final_note
//                                   Skipped (7)   "Send to counselor" -> sent_on, WIP (2)
//   adviser_decision = needs_info -> Pending(-5)  counselor sets outcome:
//   new case note while needs_info -> Open (1)      resolved -> Closed Complete (3); case closes if
//                                                   no other open referral
//                                                   declined / no_show -> Closed Incomplete (4)
//                                                   ongoing -> stays WIP
var GabayLifecycle = Class.create();

GabayLifecycle.STATE = { PENDING: -5, OPEN: 1, WIP: 2, CLOSED_COMPLETE: 3, CLOSED_INCOMPLETE: 4, CLOSED_SKIPPED: 7 };

GabayLifecycle.prototype = {
    P: 'x_2252533_gabay_',

    initialize: function () {},

    prepareCase: function (c) {
        if (!c.getValue('term')) {
            var snapshot = c.latest_snapshot.getRefRecord();
            c.setValue('term', snapshot.isValidRecord() ? snapshot.getValue('term') : RiskScoringEngine.activeTerm());
        }
        if (c.isNewRecord()) {
            var student = c.student.getRefRecord();
            if (student.isValidRecord()) c.setValue('program_at_open', student.getValue('program') || '(no program)');
            if (c.getValue('source') === 'faculty' || c.getValue('source') === 'self') {
                c.setValue('concern_received_on', new GlideDateTime().getValue());
            }
        }
        if (c.getValue('active') === '1' && c.getValue('student')) {
            c.setValue('open_case_key', c.getValue('student') + ':' + c.getValue('term'));
        } else c.setValue('open_case_key', '');
        if (c.getValue('active') === '1' && !c.getValue('assigned_to')) {
            var group = new GlideRecord('sys_user_group');
            if (group.get('name', 'GABAY Intake')) c.setValue('assignment_group', group.getUniqueValue());
        }
    },

    validCounselor: function (userId) {
        if (!userId) return false;
        var membership = new GlideRecord('sys_user_has_role');
        membership.addQuery('user', userId);
        membership.addQuery('user.active', true);
        membership.addQuery('role.name', this.P.slice(0, -1) + '.counselor');
        membership.addQuery('state', 'active');
        membership.setLimit(1);
        membership.query();
        return membership.hasNext();
    },

    // ------------------------------------------------------------------ case decision

    // Before-update rule on the case when adviser_decision changes. Returns an error message to abort,
    // or '' when the change is allowed (and current has been adjusted).
    validateDecision: function (current, previous) {
        var S = GabayLifecycle.STATE;
        var before = previous.getValue('adviser_decision') || '';
        var now = current.getValue('adviser_decision') || '';

        if (before === 'confirmed' && now !== 'confirmed') {
            return 'This case is already confirmed and has a referral. Close the referral instead of changing the decision.';
        }
        if (before === 'dismissed' && now !== 'dismissed') {
            return 'This case was dismissed and is closed. A new risk scan will open a new case if needed.';
        }
        // First decision of any kind = the adviser reviewed the case. Kept if the case later goes back
        // to the adviser (needs info, then a new note), so the stat measures time to FIRST review.
        if (!before && now && !current.getValue('decided_on')) {
            current.setValue('decided_on', new GlideDateTime().getValue());
        }
        if (now === 'confirmed') {
            var svc = current.selected_service.getRefRecord();
            if (!svc.isValidRecord() || svc.getValue('active') !== '1') {
                return 'Select an active support service before confirming the case.';
            }
            if (!this.validCounselor(svc.getValue('counselor'))) {
                return 'Select a service with an active GABAY counselor. Ask a GABAY admin if it needs to be reassigned.';
            }
            current.setValue('state', S.WIP);
            current.setValue('referral_creation_status', 'pending');
            var suggestions = current.getValue('ai_recommendations');
            current.setValue('suggested_service_selection', current.getValue('ai_summary_log') && suggestions ?
                (this._pickedRecommended(current) ? 'yes' : 'no') : '');
        } else if (now === 'dismissed') {
            if (!String(current.getValue('dismissal_reason') || '').trim()) {
                return 'A dismissal reason is required to dismiss a case.';
            }
            current.setValue('state', S.CLOSED_SKIPPED);
            current.setValue('active', false);
        } else if (now === 'needs_info') {
            current.setValue('state', S.PENDING);
        } else if (now === '') {
            current.setValue('state', S.OPEN);
        }
        return '';
    },

    // After-insert rule on Case Note: a new note on a "needs info" case puts it back to the adviser.
    reopenOnNote: function (note) {
        var c = note.at_risk_case.getRefRecord();
        if (!c.isValidRecord() || c.getValue('adviser_decision') !== 'needs_info') return false;
        c.setValue('adviser_decision', '');
        c.setValue('state', GabayLifecycle.STATE.OPEN);
        c.work_notes = 'New case note added; the case is back with the adviser for a decision.';
        if (!c.update()) { gs.error('GabayLifecycle: could not reopen case ' + c.getValue('number')); return false; }
        return true;
    },

    // ------------------------------------------------------------------ referral

    // Before-insert rule on Referral (the "data policy"): only for confirmed cases.
    validateNewReferral: function (current) {
        var c = current.at_risk_case.getRefRecord();
        if (!c.isValidRecord()) return 'A referral must belong to an At-Risk Case.';
        if (c.getValue('adviser_decision') !== 'confirmed') {
            return 'Referrals can only be created after the adviser confirms the case (' + c.getValue('number') + ').';
        }
        if (c.getValue('active') !== '1') return 'Referrals require an active case.';
        var service = current.service.getRefRecord();
        if (!service.isValidRecord() || service.getValue('active') !== '1' || !this.validCounselor(current.getValue('assigned_to'))) {
            return 'A referral needs an active support service and an active GABAY counselor.';
        }
        if (!current.getValue('previous_referral')) {
            if (this._caseReferral(c.getUniqueValue())) return 'An initial referral already exists for this case.';
            current.setValue('initial_case_key', c.getUniqueValue());
        }
        current.setValue('state', GabayLifecycle.STATE.OPEN);
        if (!current.getValue('ai_status')) current.setValue('ai_status', 'pending');
        return '';
    },

    // "Send to counselor" UI action. Read the stored state before applying submitted note edits.
    sendToCounselor: function (submitted) {
        var r = new GlideRecord(this.P + 'referral');
        if (!r.get(submitted.getUniqueValue()) || !r.canWrite() || !this._canManageCase(r.at_risk_case.getRefRecord())) {
            return { ok: false, message: 'This referral is unavailable.' };
        }
        if (r.getValue('sent_on')) return { ok: false, message: 'This referral was already sent on ' + r.getDisplayValue('sent_on') + '.' };
        if (r.getValue('active') !== '1') return { ok: false, message: 'Only an active referral can be sent.' };
        var note = String(submitted.getValue('final_note') || '');
        if (!note.trim()) return { ok: false, message: 'Write and review the final note before sending.' };
        if (!this.validCounselor(r.getValue('assigned_to'))) return { ok: false, message: 'Assign an active GABAY counselor before sending.' };
        if (r.getValue('ai_status') === 'pending') {
            r.setValue('ai_status', 'manual');
            r.setValue('ai_queued_on', '');
        }
        var draft = String(r.getValue('ai_draft_note') || '').trim();
        r.setValue('final_note', note);
        r.setValue('sent_on', new GlideDateTime().getValue());
        r.setValue('due_date', this.nextFollowUp()); // the "GABAY - Referral follow-up" flow waits until this
        r.setValue('state', GabayLifecycle.STATE.WIP);
        r.work_notes = 'Sent to ' + r.assigned_to.getDisplayValue() + ' by ' + gs.getUserDisplayName() + '.';
        if (!r.update()) return { ok: false, message: 'Could not save the referral. ' + (r.getLastErrorMessage() || '') };
        if (draft) this._recordUserAction(r.getValue('ai_draft_log'), r.getValue('at_risk_case'), 'referral_note',
            draft === note.trim() ? 'accepted' : 'edited');
        return { ok: true, message: 'Referral sent to ' + r.assigned_to.getDisplayValue() + '.' };
    },

    _canManageCase: function (c) {
        return c.isValidRecord() && c.canWrite() && (gs.hasRole('x_2252533_gabay.admin') ||
            (gs.hasRole('x_2252533_gabay.adviser') && String(c.student.adviser) === gs.getUserID()));
    },

    _caseReferral: function (caseId) {
        var r = new GlideRecord(this.P + 'referral');
        r.addQuery('at_risk_case', caseId);
        r.orderBy('sys_created_on');
        r.setLimit(1);
        r.query();
        return r.next() ? r : null;
    },

    canRetryInitialReferral: function (c) {
        return this._canManageCase(c) && c.getValue('active') === '1' && c.getValue('adviser_decision') === 'confirmed' &&
            !this._caseReferral(c.getUniqueValue());
    },

    retryInitialReferral: function (c) {
        if (!this.canRetryInitialReferral(c)) return null;
        var service = c.selected_service.getRefRecord();
        if (!service.isValidRecord() || service.getValue('active') !== '1' || !this.validCounselor(service.getValue('counselor'))) return null;
        var ref = new GlideRecord(this.P + 'referral');
        ref.initialize();
        ref.setValue('at_risk_case', c.getUniqueValue());
        ref.setValue('service', service.getUniqueValue());
        ref.setValue('assigned_to', service.getValue('counselor'));
        ref.setValue('short_description', 'Referral for ' + c.getValue('number'));
        return ref.insert() ? ref : this._caseReferral(c.getUniqueValue());
    },

    markReferralCreated: function (r) {
        var c = r.at_risk_case.getRefRecord();
        if (!c.isValidRecord() || c.getValue('referral_creation_status') === 'ready') return;
        c.setValue('referral_creation_status', 'ready');
        c.update();
    },

    acknowledgeConcern: function (c) {
        var received = c.getValue('concern_received_on');
        if (!this._canManageCase(c) || !received) return false;
        var check = new GlideRecord(this.P + 'at_risk_case');
        if (!check.get(c.getUniqueValue()) || check.getValue('concern_received_on') !== received ||
            (check.getValue('concern_acknowledged_on') || '') >= received) return false;
        check.setValue('concern_acknowledged_on', received);
        return !!check.update();
    },

    _lastFailedReferral: function (c) {
        var r = new GlideRecord(this.P + 'referral');
        r.addQuery('at_risk_case', c.getUniqueValue());
        r.addQuery('active', true);
        r.setLimit(1);
        r.query();
        if (r.hasNext()) return '';
        var last = new GlideRecord(this.P + 'referral');
        last.addQuery('at_risk_case', c.getUniqueValue());
        last.orderByDesc('sys_created_on');
        last.orderByDesc('number');
        last.setLimit(1);
        last.query();
        if (!last.next() || ['declined', 'no_show'].indexOf(last.getValue('outcome')) < 0) return '';
        return last.getUniqueValue();
    },

    canFollowUp: function (c) {
        return this._canManageCase(c) && c.getValue('active') === '1' &&
            c.getValue('adviser_decision') === 'confirmed' && !!this._lastFailedReferral(c);
    },

    followUpAfterReferral: function (submitted, closeCase) {
        var c = new GlideRecord(this.P + 'at_risk_case');
        var caseId = submitted.getUniqueValue();
        if (!c.get(caseId) || !this._canManageCase(c)) {
            return { ok: false, message: 'This case is unavailable for follow-up.' };
        }
        var now = new GlideDateTime();
        var expiry = new GlideDateTime(now.getValue());
        expiry.addSeconds(-120);
        var token = gs.generateGUID();
        var claim = new GlideRecord(this.P + 'at_risk_case');
        claim.addQuery('sys_id', caseId);
        claim.addQuery('active', true);
        claim.addQuery('adviser_decision', 'confirmed');
        claim.addEncodedQuery('follow_up_lockISEMPTY^ORfollow_up_locked_on<' + expiry.getValue());
        claim.setValue('follow_up_lock', token);
        claim.setValue('follow_up_locked_on', now.getValue());
        claim.setWorkflow(false);
        claim.updateMultiple();
        if (!c.get(caseId) || c.getValue('follow_up_lock') !== token) {
            return { ok: false, message: 'This case is closed or another follow-up is already in progress.' };
        }
        try {
            return this._applyFollowUp(c, submitted, closeCase);
        } finally {
            var release = new GlideRecord(this.P + 'at_risk_case');
            release.addQuery('sys_id', caseId);
            release.addQuery('follow_up_lock', token);
            release.setValue('follow_up_lock', '');
            release.setValue('follow_up_locked_on', '');
            release.setWorkflow(false);
            release.updateMultiple();
        }
    },

    _applyFollowUp: function (c, submitted, closeCase) {
        var previousRef = this._lastFailedReferral(c);
        if (!previousRef) return { ok: false, message: 'Follow-up requires a declined or missed referral and no active referral.' };
        var reason = String(submitted.getValue('follow_up_note') || '').trim();
        if (!reason) return { ok: false, message: 'Enter a follow-up or closure reason before continuing.' };
        if (closeCase) {
            c.setValue('state', GabayLifecycle.STATE.CLOSED_INCOMPLETE);
            c.setValue('active', false);
            c.setValue('follow_up_note', reason);
            c.work_notes = 'Closed after unsuccessful referral: ' + reason;
            return c.update() ? { ok: true, message: 'Case closed with the follow-up reason.' } : { ok: false, message: 'The case could not be closed.' };
        }
        var service = submitted.selected_service.getRefRecord();
        if (!service.isValidRecord() || service.getValue('active') !== '1' || !this.validCounselor(service.getValue('counselor'))) {
            return { ok: false, message: 'Select an active support service with an assigned counselor.' };
        }
        var r = new GlideRecord(this.P + 'referral');
        r.initialize();
        r.setValue('at_risk_case', c.getUniqueValue());
        r.setValue('service', service.getUniqueValue());
        r.setValue('assigned_to', service.getValue('counselor'));
        r.setValue('previous_referral', previousRef);
        r.setValue('short_description', 'Follow-up referral for ' + c.getValue('number'));
        r.work_notes = 'Adviser follow-up reason: ' + reason;
        var id = r.insert();
        return id ? { ok: true, message: 'Follow-up referral created. Review and send it to the counselor.', referral: r } :
            { ok: false, message: 'The referral could not be created. Refresh the case and check for an existing follow-up.' };
    },

    // Validate the counselor's record without imposing new requirements on older closed referrals.
    validateIntervention: function (current, previous) {
        var firstContact = current.getValue('first_contact_on') || '';
        var deliveredOn = current.getValue('intervention_delivered_on') || '';
        var support = String(current.getValue('intervention_summary') || '').trim();
        var nextCheckIn = current.getValue('next_check_in_on') || '';
        var share = ['1', 'true'].indexOf(current.getValue('share_next_check_in')) >= 0;
        var basis = current.getValue('resolution_basis') || '';
        var outcome = current.getValue('outcome') || '';
        var changed = function (field) {
            return (current.getValue(field) || '') !== (previous ? previous.getValue(field) || '' : '');
        };
        var resolved = outcome === 'resolved';
        var checkInChanged = changed('next_check_in_on');
        var shareChanged = changed('share_next_check_in') && (share || previous);
        var ownerChanged = changed('assigned_to');
        var interventionChanged = changed('first_contact_on') || changed('intervention_delivered_on') ||
            changed('intervention_summary') || checkInChanged || shareChanged || changed('resolution_basis');
        var closingDetailsChanged = resolved && (changed('outcome') || (basis === 'no_support_needed' && changed('outcome_notes')));
        var checkInOwnerChanged = nextCheckIn && ownerChanged && !this._isFinalReferralOutcome(outcome);
        if (!interventionChanged && !closingDetailsChanged && !checkInOwnerChanged) return '';

        var sent = current.getValue('sent_on');
        if (!sent) return 'Record intervention details after the referral is sent to the counselor.';
        var now = new GlideDateTime().getValue();
        if (share && (shareChanged || checkInChanged) && (!nextCheckIn || nextCheckIn <= now || this._isFinalReferralOutcome(outcome))) {
            return 'Choose a future check-in on an open referral before sharing it with the student.';
        }
        if (firstContact && (firstContact < sent || firstContact > now)) return 'First student contact must be between the referral send time and now.';
        if (deliveredOn && (!firstContact || deliveredOn < firstContact || deliveredOn > now || !support)) {
            return 'Record first contact, a support delivery time, and what support was delivered.';
        }
        if (nextCheckIn && checkInChanged) {
            if (this._isFinalReferralOutcome(outcome)) return 'Schedule the next check-in on an open referral.';
            if (nextCheckIn <= now) return 'Set the next check-in for a future time.';
        }
        if (nextCheckIn && !this._isFinalReferralOutcome(outcome) && (checkInChanged || ownerChanged || (share && shareChanged)) &&
            !this.validCounselor(current.getValue('assigned_to'))) return 'Assign an active GABAY counselor to own the next check-in.';
        if (basis && !resolved && changed('resolution_basis')) return 'Choose a resolution basis when marking the referral Resolved.';
        if (!resolved) return '';
        if (basis === 'support_delivered') return deliveredOn ? '' : 'Record the support delivered and its date before resolving the referral.';
        if (basis === 'no_support_needed') {
            if (deliveredOn || support) return 'Choose Support delivered when the record contains delivered support.';
            return String(current.getValue('outcome_notes') || '').trim() ? '' : 'Explain in Outcome notes why the referral is closing without delivered support.';
        }
        return 'Choose a resolution basis before marking the referral Resolved.';
    },

    recordCounselorAction: function (submitted, action) {
        var referral = new GlideRecord(this.P + 'referral');
        if (!referral.get(submitted.getUniqueValue()) || !referral.canWrite() || !referral.getValue('sent_on') ||
            referral.getValue('active') !== '1' || (!gs.hasRole(this.P.slice(0, -1) + '.admin') &&
                (!gs.hasRole(this.P.slice(0, -1) + '.counselor') || referral.getValue('assigned_to') !== gs.getUserID()))) {
            return 'This action is available on an open referral you are assigned to.';
        }
        var now = new GlideDateTime().getValue();
        if (action === 'acknowledge') {
            if (referral.getValue('referral_acknowledged_on')) return 'This referral was already acknowledged.';
            referral.setValue('referral_acknowledged_on', now);
        } else {
            var scheduled = referral.getValue('next_check_in_on');
            if (!scheduled || scheduled !== submitted.getValue('next_check_in_on')) return 'Refresh the referral and use its saved check-in time.';
            if (action !== 'complete' && action !== 'missed') return 'Choose a valid check-in result.';
            if (action === 'missed' && scheduled > now) return 'A check-in can be marked missed once its scheduled time has passed.';
            referral.setValue('next_check_in_on', '');
            referral.setValue('share_next_check_in', false);
            referral.setValue('check_in_result', action === 'complete' ? 'completed' : 'missed');
            referral.work_notes = 'Check-in ' + (action === 'complete' ? 'completed' : 'missed') + '. Scheduled for ' + scheduled + ' UTC.';
        }
        return referral.update() ? '' : 'The referral could not be updated. Refresh and try again.';
    },

    recordCheckInChange: function (current, previous) {
        var before = previous.getValue('next_check_in_on') || '';
        var after = current.getValue('next_check_in_on') || '';
        var closed = previous.getValue('active') === '1' && current.getValue('active') !== '1';
        if ((!before && !after) || (before === after && !closed)) return;
        var eventType = 'cancelled';
        if (after && !closed) eventType = before ? 'rescheduled' : 'scheduled';
        if (before && !after && !closed) {
            var result = current.getValue('check_in_result');
            if (result === 'completed' || result === 'missed') eventType = result;
        }
        var event = new GlideRecord(this.P + 'check_in_event');
        event.initialize();
        event.setValue('referral', current.getUniqueValue());
        event.setValue('event_type', eventType);
        if (eventType === 'rescheduled') event.setValue('previous_time', before);
        event.setValue('scheduled_time', eventType === 'scheduled' || eventType === 'rescheduled' ? after : before);
        event.setValue('recorded_by', gs.getUserID());
        if (!event.insert()) gs.error('GABAY: could not record check-in history for ' + current.getValue('number') + '.');
    },

    remindDueCheckIns: function () {
        var ref = new GlideRecord(this.P + 'referral');
        ref.addQuery('active', true);
        ref.addNotNullQuery('sent_on');
        ref.addNotNullQuery('next_check_in_on');
        ref.addQuery('next_check_in_on', '<=', new GlideDateTime().getValue());
        ref.orderBy('next_check_in_on');
        ref.query();
        var sent = 0;
        while (sent < 50 && ref.next()) {
            var scheduled = ref.getValue('next_check_in_on');
            var prior = ref.getValue('check_in_reminder_claim') || '';
            if (prior.indexOf(scheduled + '|') === 0 || !this.validCounselor(ref.getValue('assigned_to'))) continue;
            var token = scheduled + '|' + gs.generateGUID();
            var claim = new GlideRecord(this.P + 'referral');
            claim.addQuery('sys_id', ref.getUniqueValue());
            claim.addQuery('active', true);
            claim.addQuery('next_check_in_on', scheduled);
            if (prior) claim.addQuery('check_in_reminder_claim', prior);
            else claim.addNullQuery('check_in_reminder_claim');
            claim.setWorkflow(false);
            claim.setValue('check_in_reminder_claim', token);
            claim.updateMultiple();
            var confirmed = new GlideRecord(this.P + 'referral');
            if (confirmed.get(ref.getUniqueValue()) && confirmed.getValue('active') === '1' &&
                confirmed.getValue('next_check_in_on') === scheduled && confirmed.getValue('check_in_reminder_claim') === token) {
                gs.eventQueue(this.P.slice(0, -1) + '.checkin.due', confirmed);
                sent++;
            }
        }
    },

    _isFinalReferralOutcome: function (outcome) {
        return ['resolved', 'declined', 'no_show'].indexOf(outcome) >= 0;
    },

    // Before-update rule on Referral when outcome changes.
    applyOutcome: function (current, previous) {
        var S = GabayLifecycle.STATE;
        var outcome = current.getValue('outcome');
        if (!current.getValue('sent_on')) return 'Record an outcome only after the referral has been sent.';
        if (['resolved', 'ongoing', 'declined', 'no_show'].indexOf(outcome) < 0) return 'An outcome cannot be cleared. Select a valid outcome.';
        var prior = previous && previous.getValue('outcome');
        if (this._isFinalReferralOutcome(prior) && prior !== outcome) {
            var reason = String(current.getValue('outcome_correction_reason') || '').trim();
            if (!gs.hasRole('x_2252533_gabay.admin') || !reason) return 'A GABAY admin must enter a correction reason before changing a final outcome.';
            var parent = current.at_risk_case.getRefRecord();
            if (outcome === 'ongoing' || (prior === 'resolved' && outcome !== 'resolved' && parent.getValue('active') !== '1')) {
                return 'Keep this referral closed and open a new case for further support.';
            }
            current.work_notes = 'Outcome corrected: ' + reason;
            current.setValue('outcome_correction_reason', '');
        }
        if (outcome === 'resolved') {
            current.setValue('state', S.CLOSED_COMPLETE);
            current.setValue('active', false);
        } else if (outcome === 'declined' || outcome === 'no_show') {
            current.setValue('state', S.CLOSED_INCOMPLETE);
            current.setValue('active', false);
        } else if (outcome === 'ongoing') {
            current.setValue('state', S.WIP);
        }
        return '';
    },

    // After-update rule on Referral when it closes as resolved: close the case if nothing else is open.
    closeCaseIfDone: function (r) {
        if (r.getValue('outcome') !== 'resolved') return false;
        var open = new GlideAggregate(this.P + 'referral');
        open.addQuery('at_risk_case', r.getValue('at_risk_case'));
        open.addQuery('active', true);
        open.addAggregate('COUNT');
        open.query();
        if (open.next() && parseInt(open.getAggregate('COUNT'), 10) > 0) return false;
        var c = r.at_risk_case.getRefRecord();
        if (!c.isValidRecord() || c.getValue('active') !== '1') return false;
        c.setValue('state', GabayLifecycle.STATE.CLOSED_COMPLETE);
        c.setValue('active', false);
        c.work_notes = 'Closed: referral ' + r.getValue('number') + ' was resolved.';
        if (!c.update()) { gs.error('GabayLifecycle: could not close case ' + c.getValue('number')); return false; }
        return true;
    },

    // ------------------------------------------------------------------ follow-up, outcome and SLA events

    // Next follow-up time (UTC 'yyyy-MM-dd HH:mm:ss'): now + x_2252533_gabay.followup_minutes (default 7 days).
    // Fluent flows cannot read a property in a fixed wait, so the flow waits until this stored time instead.
    // Pass forFlow = true from a flow inline script: Flow Designer reads a returned date-time string in the
    // session time zone, so it must get local time (yyyy-MM-dd HH:mm:ss), not UTC, or it lands hours off.
    nextFollowUp: function (forFlow) {
        var minutes = parseInt(gs.getProperty('x_2252533_gabay.followup_minutes', '10080'), 10);
        if (!(minutes > 0)) minutes = 10080;
        var due = new GlideDateTime();
        due.addSeconds(minutes * 60);
        return forFlow ? due.getDisplayValueInternal() : due.getValue();
    },

    // After-update rule on Referral when an outcome is recorded: tell the adviser (event parm1 = adviser).
    notifyOutcome: function (r) {
        var adviserId = String(r.at_risk_case.assigned_to || '');
        if (!adviserId) return false;
        gs.eventQueue('x_2252533_gabay.referral.outcome', r, adviserId, r.getDisplayValue('outcome'));
        return true;
    },

    // After-update rule on task_sla when a GABAY case's review SLA breaches: escalate to the program heads.
    // parm1 = program, parm2 = adviser name. No student name or ID goes into the event or the email.
    escalateBreach: function (taskSla) {
        var c = new GlideRecord(this.P + 'at_risk_case');
        if (!c.get(taskSla.getValue('task'))) return false;
        gs.eventQueue('x_2252533_gabay.review.breached', c, c.student.program.toString(), c.assigned_to.getDisplayValue());
        return true;
    },

    // ------------------------------------------------------------------ AI Log user_action

    recordSummaryFeedback: function (c) {
        var feedback = c.getValue('summary_feedback');
        if (!this.canRecordSummaryFeedback(c)) return false;
        return this._recordUserAction(c.getValue('ai_summary_log'), c.getUniqueValue(), 'case_summary', feedback, true);
    },

    canRecordSummaryFeedback: function (c) {
        return !!c.getValue('ai_summary_log') &&
            ['accepted', 'needs_correction', 'rejected'].indexOf(c.getValue('summary_feedback')) >= 0 &&
            ['generated', 'fallback'].indexOf(c.getValue('ai_status')) >= 0;
    },

    // Link feedback to the output the adviser reviewed, including when a case has multiple referrals.
    _recordUserAction: function (logId, caseId, feature, userAction, explicitFeedback) {
        if (!logId) return false;
        var l = new GlideRecord(this.P + 'ai_log');
        if (!l.get(logId) || l.getValue('at_risk_case') !== caseId || l.getValue('feature') !== feature ||
            ['success', 'fallback'].indexOf(l.getValue('status')) < 0) return false;
        l.setValue('user_action', userAction);
        if (explicitFeedback) l.setValue('feedback_recorded_on', new GlideDateTime().getValue());
        if (!l.update()) { gs.error('GabayLifecycle: could not set user_action on AI Log ' + l.getUniqueValue()); return false; }
        return true;
    },

    // Did the adviser pick one of the services the AI recommended?
    _pickedRecommended: function (c) {
        var name = c.selected_service.getDisplayValue();
        var recs = String(c.getValue('ai_recommendations') || '');
        return !!name && recs.indexOf('. ' + name + ':') > -1;
    },

    type: 'GabayLifecycle',
};
