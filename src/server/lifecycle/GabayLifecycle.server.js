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
            if (!svc.getValue('counselor')) {
                return 'The selected service "' + svc.getValue('name') + '" has no counselor yet. Ask a GABAY admin to set one.';
            }
            current.setValue('state', S.WIP);
            this.recordUserAction(current, 'case_summary', this._pickedRecommended(current) ? 'accepted' : 'edited');
        } else if (now === 'dismissed') {
            if (!String(current.getValue('dismissal_reason') || '').trim()) {
                return 'A dismissal reason is required to dismiss a case.';
            }
            current.setValue('state', S.CLOSED_SKIPPED);
            current.setValue('active', false);
            this.recordUserAction(current, 'case_summary', 'rejected');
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
        current.setValue('state', GabayLifecycle.STATE.OPEN);
        if (!current.getValue('ai_status')) current.setValue('ai_status', 'pending');
        return '';
    },

    // "Send to counselor" UI action. Returns { ok, message }.
    sendToCounselor: function (r) {
        if (r.getValue('sent_on')) return { ok: false, message: 'This referral was already sent on ' + r.getDisplayValue('sent_on') + '.' };
        if (!String(r.getValue('final_note') || '').trim()) return { ok: false, message: 'Write the final note before sending.' };
        if (!r.getValue('assigned_to')) return { ok: false, message: 'The referral has no counselor assigned.' };
        if (r.getValue('ai_status') === 'pending') {
            return { ok: false, message: 'The AI draft is still being prepared. Wait a minute, or clear and write the final note yourself.' };
        }
        var draft = String(r.getValue('ai_draft_note') || '').trim();
        var final = String(r.getValue('final_note') || '').trim();
        r.setValue('sent_on', new GlideDateTime().getValue());
        r.setValue('due_date', this.nextFollowUp()); // the "GABAY - Referral follow-up" flow waits until this
        r.setValue('state', GabayLifecycle.STATE.WIP);
        r.work_notes = 'Sent to ' + r.assigned_to.getDisplayValue() + ' by ' + gs.getUserDisplayName() + '.';
        if (!r.update()) return { ok: false, message: 'Could not save the referral. ' + (r.getLastErrorMessage() || '') };
        if (draft) this.recordUserAction(r.at_risk_case.getRefRecord(), 'referral_note', draft === final ? 'accepted' : 'edited');
        return { ok: true, message: 'Referral sent to ' + r.assigned_to.getDisplayValue() + '.' };
    },

    // Before-update rule on Referral when outcome changes.
    applyOutcome: function (current) {
        var S = GabayLifecycle.STATE;
        var outcome = current.getValue('outcome');
        if (!current.getValue('sent_on')) return 'Record an outcome only after the referral has been sent.';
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

    // Marks the latest AI Log row for this case + feature with what the adviser did with the AI output.
    recordUserAction: function (c, feature, userAction) {
        if (!c || !c.isValidRecord()) return false;
        var l = new GlideRecord(this.P + 'ai_log');
        l.addQuery('at_risk_case', c.getUniqueValue());
        l.addQuery('feature', feature);
        l.addQuery('status', 'IN', 'success,fallback');
        l.orderByDesc('sys_created_on');
        l.setLimit(1);
        l.query();
        if (!l.next()) return false;
        l.setValue('user_action', userAction);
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
