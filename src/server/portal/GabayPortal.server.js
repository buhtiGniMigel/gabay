// GABAY portal intake (Phase 7c). One open case per student: a portal submission (faculty concern or
// self-referral) for a student who already has an open case is added to that case as a Case Note,
// and the new source is recorded on the case, instead of opening a second case.
//
// Called from the two record producer scripts, which run as the submitting student or faculty member.
// Their before-query rules hide most cases from them, so the lookup turns query rules off
// (setWorkflow(false)), then turns business rules back on for the update so SLAs, audit and the
// lifecycle rules still run. Nothing about the existing case is returned to the portal user.
var GabayPortal = Class.create();

GabayPortal.SOURCE_LABEL = { auto: 'Automatic scan', faculty: 'Faculty concern', self: 'Self-referral' };

GabayPortal.prototype = {
    P: 'x_2252533_gabay_',

    initialize: function () {},

    // The student's newest open case, ready to update; null when there is none.
    findOpenCase: function (studentSysId) {
        if (!studentSysId) return null;
        var c = new GlideRecord(this.P + 'at_risk_case');
        c.setWorkflow(false); // lookup only: skip the case query rule
        c.addQuery('student', studentSysId);
        c.addQuery('active', true);
        c.orderByDesc('sys_created_on');
        c.setLimit(1);
        c.query();
        if (!c.next()) return null;
        c.setWorkflow(true); // the update below runs business rules as normal
        return c;
    },

    // Adds the submission to the open case. source: 'faculty' | 'self'.
    // Returns true when the note was saved.
    attach: function (c, source, category, categoryLabel, details) {
        var sourceLabel = GabayPortal.SOURCE_LABEL[source] || source;
        var text = String(details || '').trim();

        // Record the new source. The case keeps its first source (it drives the dashboards);
        // later, different sources are listed in "Also raised by".
        if (c.getValue('source') !== source) {
            var also = String(c.getValue('additional_sources') || '');
            var list = also ? also.split(', ') : [];
            if (list.indexOf(sourceLabel) < 0) list.push(sourceLabel);
            c.setValue('additional_sources', list.join(', '));
        }
        // An empty category on a scan case gets the portal one, so lists can filter on it.
        if (!c.getValue('concern_category') && category) c.setValue('concern_category', category);

        // A case waiting for more information goes back to the adviser (same rule as a new case note).
        if (c.getValue('adviser_decision') === 'needs_info') {
            c.setValue('adviser_decision', '');
            c.setValue('state', GabayLifecycle.STATE.OPEN);
        }
        c.work_notes = sourceLabel + ' (' + categoryLabel + ') added from the portal by ' + gs.getUserDisplayName() +
            '. See Case Notes; no second case was opened.';
        // Case first, note second: the note's own rule (reopen a needs-info case) then finds nothing to do.
        if (!c.update()) gs.error('GabayPortal: case ' + c.getValue('number') + ' was not updated for the portal note');

        var note = new GlideRecord(this.P + 'case_note');
        note.initialize();
        note.setValue('at_risk_case', c.getUniqueValue());
        note.setValue('author', gs.getUserID());
        note.setValue('source', source);
        note.setValue('concern_category', category);
        note.setValue('visibility', 'adviser_only');
        note.setValue('note', sourceLabel + ' from the portal: ' + categoryLabel + '\n\n' + (text || '(No details given.)'));
        if (!note.insert()) {
            gs.error('GabayPortal: could not add the portal note to case ' + c.getValue('number'));
            return false;
        }

        return true;
    },

    type: 'GabayPortal',
};
