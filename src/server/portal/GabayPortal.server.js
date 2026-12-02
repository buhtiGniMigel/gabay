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

    teachesStudent: function (facultyId, studentId) {
        var term = RiskScoringEngine.activeTerm();
        var assigned = new GlideRecord(this.P + 'teaching_assignment');
        assigned.addQuery('instructor', facultyId);
        assigned.addQuery('term', term);
        assigned.query();
        while (assigned.next()) {
            var en = new GlideRecord(this.P + 'enrollment');
            en.setWorkflow(false);
            en.addQuery('student', studentId);
            en.addQuery('term', term);
            en.addQuery('course_code', assigned.getValue('course_code'));
            en.addQuery('section', assigned.getValue('section'));
            en.setLimit(1);
            en.query();
            if (en.hasNext()) return true;
        }
        return false;
    },

    // The student's newest open case, ready to update; null when there is none.
    findOpenCase: function (studentSysId) {
        if (!studentSysId) return null;
        var c = new GlideRecord(this.P + 'at_risk_case');
        c.setWorkflow(false); // lookup only: skip the case query rule
        c.addQuery('student', studentSysId);
        c.addQuery('active', true);
        c.addQuery('term', RiskScoringEngine.activeTerm()).addOrCondition('term', 'ISEMPTY', '');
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
        var caseId = c.getUniqueValue();
        var note = new GlideRecord(this.P + 'case_note');
        note.initialize();
        note.setValue('at_risk_case', caseId);
        note.setValue('author', gs.getUserID());
        note.setValue('source', source);
        note.setValue('concern_category', category);
        note.setValue('visibility', 'adviser_only');
        note.setValue('note', sourceLabel + ' from the portal: ' + categoryLabel + '\n\n' + (text || '(No details given.)'));
        if (!note.insert()) {
            gs.error('GabayPortal: could not save a portal submission for case ' + c.getValue('number'));
            return false;
        }

        c.setWorkflow(false);
        var reloaded = c.get(caseId);
        c.setWorkflow(true);
        if (!reloaded) return true; // the submission is already recorded on the note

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

        c.setValue('concern_received_on', new GlideDateTime().getValue());
        c.setValue('concern_acknowledged_on', '');
        c.work_notes = sourceLabel + ' (' + categoryLabel + ') added from the portal by ' + gs.getUserDisplayName() +
            '. See Case Notes.';
        if (!c.update()) gs.error('GabayPortal: submission saved, but case ' + c.getValue('number') + ' needs its intake status refreshed.');
        gs.eventQueue('x_2252533_gabay.concern.received', c);
        return true;
    },

    type: 'GabayPortal',
};
