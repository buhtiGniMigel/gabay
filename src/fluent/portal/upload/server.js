// "Upload class records" widget, server side. Runs as the signed-in user (faculty or GABAY admin).
// GabayUpload checks the role again and only returns the user's own batches (admins see all).
(function () {
    var me = gs.getUserID();
    var up = new x_2252533_gabay.GabayUpload();
    data.canUpload = up.canUpload(me);
    data.isAdmin = up.isAdmin(me);
    data.defaultTerm = x_2252533_gabay.GabayUpload.activeTerm();
    data.templates = [
        { key: 'roster', label: 'Class roster', hint: 'Upload this first. One line per student per course.' },
        { key: 'attendance', label: 'Attendance', hint: 'One line per student per class meeting.' },
        { key: 'assessment', label: 'Assessments', hint: 'One line per student per quiz, exam, project or activity.' },
    ];
    if (!data.canUpload) return;

    var action = input && input.action;
    if (action === 'template') {
        data.file = new x_2252533_gabay.GabayTemplates().get(input.key);
    } else if (action === 'upload') {
        data.result = up.createBatch(input.type, input.term, input.fileName, input.base64, me,
            { requestId: input.requestId, validationOnly: input.validationOnly === true });
    } else if (action === 'detail') {
        data.detail = up.batchDetail(input.batchId, me);
    } else if (action === 'close_stalled' && data.isAdmin) {
        data.result = up.closeStalledBatch(input.batchId);
    } else if (action === 'rebuild' && data.isAdmin) {
        var r = new x_2252533_gabay.RiskScoringEngine(input.term || data.defaultTerm).rebuildHistory();
        data.rebuild = r.message;
    }
    data.batches = up.listBatches(me, 15);
})();
