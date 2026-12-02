api.controller = function ($scope, $timeout) {
    var c = this;
    c.form = { type: 'roster', term: c.data.defaultTerm, file: null };
    c.busy = false;
    c.error = '';
    c.notice = '';
    c.open = null; // batch whose rejected lines are shown
    var poll = null;
    var requests = {};

    c.download = function (key) {
        c.server.get({ action: 'template', key: key }).then(function (r) {
            var f = r.data.file;
            if (!f) { c.error = 'That template is not available.'; return; }
            var bin = atob(f.base64), bytes = new Uint8Array(bin.length);
            for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
            var url = URL.createObjectURL(new Blob([bytes], { type: f.contentType }));
            var a = document.createElement('a');
            a.href = url; a.download = f.fileName;
            document.body.appendChild(a); a.click(); document.body.removeChild(a);
            $timeout(function () { URL.revokeObjectURL(url); }, 1000);
        });
    };

    c.fileChosen = function (input) {
        $scope.$apply(function () {
            c.form.file = input.files && input.files[0] ? input.files[0] : null;
            requests = {};
            c.error = '';
        });
    };

    c.upload = function (preview) {
        if (c.busy) return;
        c.error = ''; c.notice = '';
        var f = c.form.file;
        if (!f) { c.error = 'Choose a .csv or .xlsx file first.'; return; }
        if (!/\.(csv|xlsx)$/i.test(f.name)) { c.error = 'Upload a .csv or .xlsx file made from the GABAY template.'; return; }
        if (f.size > 5 * 1024 * 1024) { c.error = 'The file is larger than 5 MB. Split it by section.'; return; }
        var type = c.form.type;
        var term = c.form.term;
        var requestKey = JSON.stringify([preview === true, type, term]);
        if (!requests[requestKey]) requests[requestKey] = window.crypto.randomUUID();
        c.busy = true;
        var reader = new FileReader();
        reader.onload = function () {
            var base64 = String(reader.result).split(',')[1] || '';
            c.server.get({ action: 'upload', type: type, term: term, fileName: f.name, base64: base64,
                requestId: requests[requestKey], validationOnly: preview === true }).then(function (r) {
                c.busy = false;
                c.data.batches = r.data.batches;
                var res = r.data.result || {};
                if (!res.ok) { c.error = res.error || 'The upload did not go through.'; return; }
                c.notice = res.number + ' received. GABAY is checking it now; this list updates by itself.';
                if (!preview) {
                    c.form.file = null;
                    requests = {};
                    var el = document.getElementById('gabay-upload-file');
                    if (el) el.value = '';
                }
                watch();
            }, function () { c.busy = false; c.error = 'The upload did not go through. Please try again.'; });
        };
        reader.onerror = function () { $scope.$apply(function () { c.busy = false; c.error = 'The file could not be read.'; }); };
        reader.readAsDataURL(f);
    };

    c.show = function (b) {
        if (c.open && c.open.sys_id === b.sys_id) { c.open = null; return; }
        c.server.get({ action: 'detail', batchId: b.sys_id }).then(function (r) { c.open = r.data.detail; c.data.batches = r.data.batches; });
    };

    c.closeStalled = function (batch) {
        if (c.busy || !confirm('Close ' + batch.number + '? Confirm in the system log that its upload worker has stopped. Any imported records will be kept.')) return;
        c.busy = true;
        c.error = ''; c.notice = '';
        c.server.get({ action: 'close_stalled', batchId: batch.sys_id }).then(function (response) {
            c.busy = false;
            c.data.batches = response.data.batches;
            var result = response.data.result || {};
            if (result.ok) c.notice = result.message;
            else c.error = result.message || 'The batch could not be closed.';
        }, function () { c.busy = false; c.error = 'The batch could not be closed. Refresh and try again.'; });
    };

    c.rebuild = function () {
        if (!confirm('Rebuild weekly risk history for ' + c.form.term + ' from the uploaded dates? This does not open cases or call the AI.')) return;
        c.busy = true; c.notice = ''; c.error = '';
        c.server.get({ action: 'rebuild', term: c.form.term }).then(function (r) {
            c.busy = false; c.notice = r.data.rebuild || 'Done.'; c.data.batches = r.data.batches;
        }, function () { c.busy = false; c.error = 'The rebuild did not finish. Check the system log.'; });
    };

    function processing() {
        return (c.data.batches || []).some(function (b) { return b.status === 'processing'; });
    }
    function watch() {
        if (poll) $timeout.cancel(poll);
        if (!processing()) return;
        poll = $timeout(function () {
            c.server.get({ action: 'refresh' }).then(function (r) {
                c.data.batches = r.data.batches;
                watch();
            }, watch);
        }, 4000);
    }
    watch();
    $scope.$on('$destroy', function () { if (poll) $timeout.cancel(poll); });
};
