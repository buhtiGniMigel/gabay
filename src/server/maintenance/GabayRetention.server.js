var GabayRetention = Class.create();

GabayRetention.prototype = {
    P: 'x_2252533_gabay_',

    initialize: function () {},

    run: function () {
        this._retryUnclaimedUploads();
        var uploads = this._cutoff('upload_days');
        var ai = this._cutoff('ai_detail_days');
        if (uploads) this._purgeUploads(uploads);
        if (ai) this._purgeAIContent(ai);

        // Request pacing only needs recent slots. These rows contain no student information.
        var cutoff = new GlideDateTime();
        cutoff.addDaysUTC(-2);
        var requests = new GlideRecord(this.P + 'ai_request');
        requests.addQuery('sys_created_on', '<', cutoff.getValue());
        requests.addNullQuery('pause_until').addOrCondition('pause_until', '<', new GlideDateTime().getValue());
        requests.deleteMultiple();
    },

    _retryUnclaimedUploads: function () {
        var cutoff = new GlideDateTime();
        cutoff.addSeconds(-1800);
        var batch = new GlideRecord(this.P + 'upload_batch');
        batch.addQuery('status', 'processing');
        batch.addNullQuery('processing_token');
        batch.addQuery('sys_created_on', '<', cutoff.getValue());
        batch.setLimit(5);
        batch.query();
        while (batch.next()) new GabayUpload().process(batch.getUniqueValue());
    },

    _cutoff: function (setting) {
        var days = parseInt(gs.getProperty('x_2252533_gabay.retention.' + setting, ''), 10);
        if (!(days > 0)) return '';
        var date = new GlideDateTime();
        date.addDaysUTC(-days);
        return date.getValue();
    },

    _purgeUploads: function (cutoff) {
        var batch = new GlideRecord(this.P + 'upload_batch');
        batch.addQuery('status', 'IN', 'complete,partial,failed');
        batch.addQuery('finished_on', '<', cutoff);
        batch.addNullQuery('payload_purged_on');
        batch.orderBy('finished_on');
        batch.setLimit(20);
        batch.query();
        while (batch.next()) {
            try {
                if (this._purgeUpload(batch)) {
                    batch.setWorkflow(false);
                    batch.setValue('file_name', '[expired upload]');
                    batch.setValue('payload_purged_on', new GlideDateTime().getValue());
                    batch.update();
                }
            } catch (e) {
                gs.error('GABAY retention could not finish upload ' + batch.getValue('number') + '.');
            }
        }
    },

    _purgeUpload: function (batch) {
        var id = batch.getUniqueValue();
        var files = new GlideSysAttachment();
        var attached = files.getAttachments(this.P + 'upload_batch', id);
        while (attached.next()) files.deleteAttachment(attached.getUniqueValue());
        var template = GabayUpload.TEMPLATES[batch.getValue('upload_type')];
        if (template && !this._deleteChildren(template.staging, 'gabay_batch', id)) return false;
        if (!this._deleteChildren(this.P + 'upload_error', 'batch', id)) return false;
        return !files.getAttachments(this.P + 'upload_batch', id).hasNext();
    },

    _deleteChildren: function (table, key, id) {
        var records = new GlideRecord(table);
        records.addQuery(key, id);
        records.deleteMultiple();
        var left = new GlideRecord(table);
        left.addQuery(key, id);
        left.setLimit(1);
        left.query();
        return !left.hasNext();
    },

    _purgeAIContent: function (cutoff) {
        var log = new GlideRecord(this.P + 'ai_log');
        log.addQuery('sys_created_on', '<', cutoff);
        log.addNullQuery('payload_purged_on');
        log.orderBy('sys_created_on');
        log.setLimit(250);
        log.query();
        while (log.next()) {
            log.setValue('redacted_input', '');
            log.setValue('output', '');
            log.setValue('payload_purged_on', new GlideDateTime().getValue());
            log.update();
        }
    },

    type: 'GabayRetention',
};
