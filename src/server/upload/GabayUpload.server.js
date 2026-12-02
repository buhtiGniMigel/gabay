// GABAY Phase 8: teacher uploads are the only source of student data.
//
//   new x_2252533_gabay.GabayUpload().createBatch(type, term, fileName, base64)  // portal: saves the file, queues it
//   new x_2252533_gabay.GabayUpload().process(batchSysId)                         // script action: runs one batch
//
// How one batch runs (in the background, as the system user):
//   1. Read the attached .csv or .xlsx file and check the header row against the template.
//   2. Check every line (values, dates, roster membership, section ownership by the UPLOADER, duplicates).
//      Roster lines also create or update the user account (no password, student role) and the Student.
//   3. Write each line to the template's Import Set Row table. Rejected lines carry gabay_error, so the
//      transform map's onBefore script skips them; each one also gets an Upload Error with the reason.
//   4. Run the transform map (coalesce keys make re-uploads update instead of duplicating), or, when the
//      system property x_2252533_gabay.upload.direct_write is true, write the same records directly.
//   5. Count created / updated / unchanged / rejected on the batch and set Status = Complete (or Failed).
//
// Permission checks use the batch's Uploaded by user, never the system user the batch runs as:
// faculty may only touch sections they teach (a roster for a new section makes them its instructor);
// GABAY admins (and platform admins) may upload anything.
var GabayUpload = Class.create();

GabayUpload.DEFAULT_TERM = '1st Sem AY 2026-2027';
GabayUpload.activeTerm = function () {
    return gs.getProperty('x_2252533_gabay.active_term', GabayUpload.DEFAULT_TERM);
};

GabayUpload.TEMPLATES = {
    roster: {
        label: 'Class roster',
        staging: 'x_2252533_gabay_imp_roster',
        columns: ['student_id', 'first_name', 'last_name', 'email', 'program', 'year_level', 'course_code', 'section',
            'adviser_email', 'ai_consent'],
        optional: { first_name: true, last_name: true, email: true, program: true, year_level: true, adviser_email: true, ai_consent: true },
    },
    attendance: {
        label: 'Attendance',
        staging: 'x_2252533_gabay_imp_attendance',
        columns: ['student_id', 'course_code', 'section', 'class_date', 'status'],
        optional: {},
    },
    assessment: {
        label: 'Assessments',
        staging: 'x_2252533_gabay_imp_assessment',
        columns: ['student_id', 'course_code', 'section', 'assessment_id', 'type', 'title', 'score', 'max_score', 'due_date', 'submitted',
            'submitted_on'],
        optional: { score: true, submitted_on: true },
    },
};

GabayUpload.prototype = {
    P: 'x_2252533_gabay_',
    TZ_OFFSET_HOURS: 8, // Asia/Manila, no daylight saving
    MAX_LINES: 20000,
    MAX_FILE_BYTES: 5 * 1024 * 1024,
    ROLE_FACULTY: 'x_2252533_gabay.faculty',
    ROLE_ADMIN: 'x_2252533_gabay.admin',
    ATTENDANCE: { present: true, late: true, absent: true, excused: true },
    ASSESSMENT_TYPES: { quiz: true, exam: true, project: true, activity: true },

    initialize: function () {
        this._roleCache = {};
    },

    // ================================================================== portal entry points

    // Saves the uploaded file on a new Upload Batch (Status = Processing) and queues it.
    // Runs as the person uploading. Returns { ok, batchId, number } or { ok: false, error }.
    // options.queue = false: do not fire the event (scripts/run-upload.mjs then calls process() itself).
    createBatch: function (type, term, fileName, base64, userId, options) {
        userId = userId || gs.getUserID();
        options = options || {};
        if (!this.canUpload(userId)) return { ok: false, error: 'Only faculty and GABAY admins can upload class records.' };
        if (!GabayUpload.TEMPLATES[type]) return { ok: false, error: 'Pick a template: class roster, attendance or assessments.' };
        term = (term || '').trim() || GabayUpload.activeTerm();
        if (term.length > 40) return { ok: false, error: 'The term name is too long (40 characters at most).' };
        if (term !== GabayUpload.activeTerm() && !this.isAdmin(userId)) return { ok: false, error: 'Use the active term for class uploads.' };
        fileName = (fileName || '').replace(/[\\\/]/g, '_').trim();
        var ext = this._ext(fileName);
        if (ext !== 'csv' && ext !== 'xlsx') return { ok: false, error: 'Upload a .csv or .xlsx file made from the GABAY template.' };
        if (!base64) return { ok: false, error: 'The file is empty.' };
        if (base64.length * 0.75 > this.MAX_FILE_BYTES) return { ok: false, error: 'The file is larger than 5 MB. Split it by section.' };

        var b = new GlideRecord(this.P + 'upload_batch');
        var requestId = options.requestId ? String(options.requestId) : '';
        if (requestId && !/^[A-Za-z0-9_-]{8,40}$/.test(requestId)) return { ok: false, error: 'The upload request ID is invalid.' };
        if (requestId) {
            b.addQuery('request_id', requestId);
            b.addQuery('uploaded_by', userId);
            b.setLimit(1);
            b.query();
            if (b.next()) {
                return { ok: true, duplicate: true, batchId: b.getUniqueValue(), number: b.getValue('number') };
            }
            b = new GlideRecord(this.P + 'upload_batch');
        }
        b.initialize();
        if (requestId) b.setValue('request_id', requestId);
        b.setValue('upload_type', type);
        b.setValue('term', term);
        b.setValue('status', 'processing');
        b.setValue('validation_only', options.validationOnly === true);
        b.setValue('uploaded_by', userId);
        b.setValue('file_name', fileName);
        var id = b.insert();
        if (!id) return { ok: false, error: 'Could not save the upload. Please try again.' };
        var contentType = ext === 'csv' ? 'text/csv'
            : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
        var attId = new GlideSysAttachment().writeBase64(b, fileName, contentType, base64);
        if (!attId) {
            this._finish(b, 'failed', 'The file could not be saved on the upload batch.');
            return { ok: false, error: 'The file could not be saved. Please try again.' };
        }
        if (options.queue !== false) gs.eventQueue('x_2252533_gabay.upload.queued', b, type, userId);
        return { ok: true, batchId: id, number: b.getValue('number') };
    },

    canUpload: function (userId) {
        return this.isAdmin(userId) || this.hasRole(userId, this.ROLE_FACULTY);
    },

    isAdmin: function (userId) {
        return this.hasRole(userId, this.ROLE_ADMIN) || this.hasRole(userId, 'admin');
    },

    // Role check for any user (not just the session user), cached per run.
    hasRole: function (userId, roleName) {
        var key = userId + '|' + roleName;
        if (this._roleCache[key] === undefined) {
            var r = new GlideRecord('sys_user_has_role');
            r.addQuery('user', userId);
            r.addQuery('role.name', roleName);
            r.addQuery('state', 'active');
            r.setLimit(1);
            r.query();
            this._roleCache[key] = r.hasNext();
        }
        return this._roleCache[key];
    },

    // Batches the user may see (their own; admins see all), newest first.
    listBatches: function (userId, limit) {
        var out = [];
        var b = new GlideRecord(this.P + 'upload_batch');
        if (!this.isAdmin(userId)) b.addQuery('uploaded_by', userId);
        b.orderByDesc('sys_created_on');
        b.setLimit(limit || 20);
        b.query();
        while (b.next()) out.push(this._batchSummary(b));
        return out;
    },

    // One batch with its rejected lines, if the user may see it. Returns null otherwise.
    batchDetail: function (batchId, userId) {
        var b = new GlideRecord(this.P + 'upload_batch');
        if (!b.get(batchId)) return null;
        if (b.getValue('uploaded_by') !== userId && !this.isAdmin(userId)) return null;
        var d = this._batchSummary(b);
        d.errors = [];
        var e = new GlideRecord(this.P + 'upload_error');
        e.addQuery('batch', batchId);
        e.orderBy('line');
        e.setLimit(500);
        e.query();
        while (e.next()) d.errors.push({ line: e.getValue('line'), student_id: e.getValue('student_id'), reason: e.getValue('reason') });
        return d;
    },

    _batchSummary: function (b) {
        var status = b.getValue('status');
        var message = b.getValue('message') || '';
        var label = b.getDisplayValue('status');
        if (this.isStalled(b)) {
            status = 'needs_review';
            label = 'Needs review';
            message = 'An administrator should review this upload. Some lines may already have been saved.';
        }
        return {
            sys_id: b.getUniqueValue(), number: b.getValue('number'), type: b.getValue('upload_type'),
            type_label: b.getDisplayValue('upload_type'), term: b.getValue('term'), file_name: b.getValue('file_name'),
            status: status, status_label: label, validation_only: ['1', 'true'].indexOf(b.getValue('validation_only')) !== -1,
            uploaded_by: b.getDisplayValue('uploaded_by'), created: b.getDisplayValue('sys_created_on'),
            total: parseInt(b.getValue('rows_total'), 10) || 0, created_n: parseInt(b.getValue('rows_created'), 10) || 0,
            updated: parseInt(b.getValue('rows_updated'), 10) || 0, unchanged: parseInt(b.getValue('rows_unchanged'), 10) || 0,
            rejected: parseInt(b.getValue('rows_rejected'), 10) || 0,
            students_created: parseInt(b.getValue('students_created'), 10) || 0,
            students_updated: parseInt(b.getValue('students_updated'), 10) || 0,
            message: message,
        };
    },

    isStalled: function (batch) {
        if (batch.getValue('status') !== 'processing' || !batch.getValue('processing_token')) return false;
        var cutoff = new GlideDateTime();
        cutoff.addSeconds(-1800);
        return batch.getValue('sys_updated_on') < cutoff.getValue();
    },

    closeStalledBatch: function (batchId) {
        if (!this.isAdmin(gs.getUserID())) return { ok: false, message: 'Only a GABAY administrator can close an interrupted upload.' };
        var batch = new GlideRecord(this.P + 'upload_batch');
        if (!batch.get(batchId) || !this.isStalled(batch)) return { ok: false, message: 'This upload is no longer awaiting review.' };

        var finishedOn = new GlideDateTime().getValue();
        var close = new GlideRecord(this.P + 'upload_batch');
        close.addQuery('sys_id', batchId);
        close.addQuery('status', 'processing');
        close.addQuery('processing_token', batch.getValue('processing_token'));
        close.addQuery('sys_updated_on', batch.getValue('sys_updated_on'));
        close.addQuery('sys_mod_count', batch.getValue('sys_mod_count'));
        close.setValue('status', 'failed');
        close.setValue('finished_on', finishedOn);
        close.setValue('message', 'An administrator closed this interrupted upload after review. Some lines may already be saved. Submit the original or corrected file as a new upload.');
        close.updateMultiple();
        if (!batch.get(batchId) || batch.getValue('status') !== 'failed' || batch.getValue('finished_on') !== finishedOn) {
            return { ok: false, message: 'The upload changed during review. Refresh and inspect its latest status.' };
        }
        return { ok: true, message: 'Interrupted upload closed. Submit the original or corrected file as a new upload.' };
    },

    // ================================================================== background processing

    process: function (batchId) {
        var b = new GlideRecord(this.P + 'upload_batch');
        if (!b.get(batchId)) { gs.error('GABAY upload: batch ' + batchId + ' not found'); return null; }
        if (b.getValue('status') !== 'processing') {
            gs.warn('GABAY upload: ' + b.getValue('number') + ' is ' + b.getValue('status') + '; not processed again');
            return null;
        }
        var token = gs.generateGUID();
        var claim = new GlideRecord(this.P + 'upload_batch');
        claim.addQuery('sys_id', batchId);
        claim.addQuery('status', 'processing');
        claim.addNullQuery('processing_token');
        claim.setValue('processing_token', token);
        claim.updateMultiple();
        if (!b.get(batchId) || b.getValue('processing_token') !== token) return null;
        try {
            return this._process(b);
        } catch (e) {
            if (!this._ownsClaim(b)) return null;
            var msg = (e && e.gabayUser) ? e.message : 'Processing stopped because of a system error: ' + e +
                '. Nothing after the error was saved. Ask a GABAY admin to check the system log.';
            gs.error('GABAY upload ' + b.getValue('number') + ' failed: ' + e + (e && e.stack ? '\n' + e.stack : ''));
            this._finish(b, 'failed', msg);
            return { status: 'failed', message: msg };
        }
    },

    _ownsClaim: function (batch) {
        var token = batch.getValue('processing_token');
        if (!token) return false;
        var saved = new GlideRecord(this.P + 'upload_batch');
        return saved.get(batch.getUniqueValue()) && saved.getValue('status') === 'processing' && saved.getValue('processing_token') === token;
    },

    _process: function (b) {
        var type = b.getValue('upload_type');
        var T = GabayUpload.TEMPLATES[type];
        if (!T) this._userError('Unknown template "' + type + '".');
        var uploader = b.getValue('uploaded_by');
        if (!uploader || !this.canUpload(uploader)) this._userError('The person who uploaded this file is not faculty or a GABAY admin.');
        if (b.getValue('term') !== GabayUpload.activeTerm() && !this.isAdmin(uploader)) this._userError('The upload is no longer for the active term.');

        var file = this._readFile(b, T);
        var ctx = this._context(b, type, uploader);
        var result = { errors: [], rows: [], studentsCreated: 0, studentsUpdated: 0 };

        // 1. Check every line against the current roster and source records.
        if (type === 'roster') this._checkRoster(file.rows, ctx, result);
        else if (type === 'attendance') this._checkAttendance(file.rows, ctx, result);
        else this._checkAssessments(file.rows, ctx, result);
        if (!this._ownsClaim(b)) return null;

        if (['1', 'true'].indexOf(b.getValue('validation_only')) !== -1) {
            for (var j = 0; j < result.errors.length; j++) this._saveError(b, result.errors[j]);
            b.setValue('rows_total', file.rows.length);
            b.setValue('rows_rejected', result.errors.length);
            var previewStatus = result.errors.length ? 'partial' : 'complete';
            var previewMessage = result.rows.length + ' lines passed validation. Select Upload to apply the file.';
            this._finish(b, previewStatus, previewMessage);
            return { status: previewStatus, message: previewMessage };
        }

        // 2. staging rows in a new import set
        var set = new GlideRecord('sys_import_set');
        set.initialize();
        set.setValue('table_name', T.staging);
        set.setValue('mode', 'synchronous');
        set.setValue('state', 'loading');
        set.setValue('short_description', 'GABAY ' + b.getValue('number') + ' ' + T.label);
        var setId = set.insert();
        if (!setId) this._userError('Could not create the import set. Ask a GABAY admin to check the system log.');
        b.setValue('import_set', setId);
        b.update();

        for (var i = 0; i < result.rows.length; i++) {
            var row = result.rows[i];
            var st = new GlideRecord(T.staging);
            st.initialize();
            st.setValue('sys_import_set', setId);
            st.setValue('gabay_batch', b.getUniqueValue());
            st.setValue('gabay_line', row.line);
            st.setValue('term', ctx.term);
            for (var f in row.fields) st.setValue(f, row.fields[f]);
            if (row.error) st.setValue('gabay_error', row.error.substring(0, 500));
            if (!st.insert()) this._userError('Could not save line ' + row.line + ' for processing: ' + st.getLastErrorMessage());
        }
        set.setValue('state', 'loaded');
        set.update();

        // 3. load into the target tables
        if (!this._ownsClaim(b)) return null;
        var counts;
        if (gs.getProperty('x_2252533_gabay.upload.direct_write', 'false') === 'true') {
            b.setValue('method', 'direct');
            this._directWrite(type, setId, T.staging);
            counts = this._transformCounts(setId, T.staging, b, result);
        } else {
            b.setValue('method', 'transform');
            var tr = new GlideImportSetTransformer();
            tr.setSyncImport(true);
            tr.transformAllMaps(set);
            counts = this._transformCounts(setId, T.staging, b, result);
        }

        // 4. rejected lines and totals
        if (!this._ownsClaim(b)) return null;
        for (var e = 0; e < result.errors.length; e++) this._saveError(b, result.errors[e]);
        b.setValue('rows_total', file.rows.length);
        b.setValue('rows_created', counts.created);
        b.setValue('rows_updated', counts.updated);
        b.setValue('rows_unchanged', counts.unchanged);
        b.setValue('rows_rejected', result.errors.length);
        b.setValue('students_created', result.studentsCreated);
        b.setValue('students_updated', result.studentsUpdated);
        var noun = { roster: 'enrollment', attendance: 'attendance record', assessment: 'assessment' }[type];
        var msg = file.rows.length + ' line(s) read: ' + counts.created + ' ' + noun + '(s) created, ' + counts.updated +
            ' updated, ' + counts.unchanged + ' unchanged, ' + result.errors.length + ' rejected.';
        if (type === 'roster') msg += ' Students: ' + result.studentsCreated + ' created, ' + result.studentsUpdated + ' updated.';
        if (result.errors.length) msg += ' See the rejected lines below; fix them in your file and upload it again (accepted lines are not duplicated).';
        var total = counts.created + counts.updated + counts.unchanged + result.errors.length;
        var status = total !== file.rows.length ? 'failed' : (result.errors.length ? 'partial' : 'complete');
        if (status === 'failed') msg += ' Row totals do not reconcile. Review this batch before retrying.';
        this._finish(b, status, msg);
        return { status: status, message: msg, counts: counts, rejected: result.errors.length };
    },

    _context: function (b, type, uploader) {
        var term = b.getValue('term') || GabayUpload.activeTerm();
        var ctx = {
            batch: b, type: type, uploader: uploader, isAdmin: this.isAdmin(uploader), term: term,
            today: this._todayManila(), window: this._termWindow(term),
            students: {}, // student_id -> { id, user }
            enrollments: {}, // student_id|course|section -> { id, instructor }
            owners: {}, // course|section -> instructor from registrar-approved teaching assignments
            legacyAssessments: {},
        };
        var assignment = new GlideRecord(this.P + 'teaching_assignment');
        assignment.addQuery('term', term);
        assignment.query();
        while (assignment.next()) ctx.owners[assignment.getValue('course_code') + '|' + assignment.getValue('section')] = assignment.getValue('instructor');
        var st = new GlideRecord(this.P + 'student');
        st.addQuery('active', true);
        st.query();
        while (st.next()) ctx.students[st.getValue('student_id')] = { id: st.getUniqueValue(), user: st.getValue('user') };
        var en = new GlideRecord(this.P + 'enrollment');
        en.addQuery('term', term);
        en.query();
        while (en.next()) {
            var sid = en.student.student_id + '';
            var key = sid + '|' + en.getValue('course_code') + '|' + (en.getValue('section') || '');
            ctx.enrollments[key] = { id: en.getUniqueValue(), instructor: en.getValue('instructor') || '' };
        }
        if (type === 'assessment') {
            var legacy = new GlideRecord(this.P + 'assessment');
            legacy.addQuery('enrollment.term', term);
            legacy.addNullQuery('source_id');
            legacy.query();
            while (legacy.next()) ctx.legacyAssessments[legacy.getValue('enrollment')] = true;
        }
        return ctx;
    },

    // ================================================================== line checks

    _checkRoster: function (rows, ctx, result) {
        var keys = Object.create(null);
        for (var i = 0; i < rows.length; i++) {
            var r = rows[i], v = r.values;
            var err = this._required(v, 'roster');
            var student = ctx.students[v.student_id];
            var section = v.course_code + '|' + v.section;
            var owner = ctx.owners[section];
            var key = v.student_id + '|' + section;
            if (!err && (!student || !student.user)) err = 'Student ' + v.student_id + ' must be registered before enrolling. Ask a GABAY admin.';
            if (!err && !owner) err = 'No approved teaching assignment for this course, section and term.';
            if (!err && owner !== ctx.uploader && !ctx.isAdmin) err = 'This section is assigned to another instructor.';
            if (!err && keys[key]) err = 'Duplicate enrollment from line ' + keys[key] + '.';
            if (err) { this._reject(result, r, err); continue; }
            keys[key] = r.line;
            // Student identity, adviser, program and consent belong to the registrar record.
            result.rows.push({ line: r.line, fields: {
                student_id: v.student_id, course_code: v.course_code, section: v.section,
                student_ref: student.id, instructor_ref: owner,
            } });
        }
    },

    _checkAttendance: function (rows, ctx, result) {
        var keys = {};
        for (var i = 0; i < rows.length; i++) {
            var r = rows[i], v = r.values;
            var err = this._required(v, 'attendance');
            var en = null, date = null, status = null;
            if (!err) { en = this._enrollmentFor(v, ctx); if (en.error) err = en.error; }
            if (!err) { date = this._date(v.class_date); if (!date) err = 'Class date "' + v.class_date + '" is not a date. Use yyyy-mm-dd, e.g. 2026-10-05.'; }
            if (!err) err = this._dateInRange('Class date', date, ctx, false);
            if (!err) {
                status = v.status.toLowerCase();
                if (!this.ATTENDANCE[status]) err = 'Status "' + v.status + '" must be present, late, absent or excused.';
            }
            var k = en && en.id ? en.id + '|' + date : '';
            if (!err && keys[k]) err = 'Same student, course, section and class date as line ' + keys[k] + '.';
            if (err) { this._reject(result, r, err); continue; }
            keys[k] = r.line;
            result.rows.push({ line: r.line, fields: this._stagingFields(v, { class_date: date, status: status, enrollment_ref: en.id }) });
        }
    },

    _checkAssessments: function (rows, ctx, result) {
        var keys = {};
        for (var i = 0; i < rows.length; i++) {
            var r = rows[i], v = r.values;
            var err = this._required(v, 'assessment');
            var en = null, type = null, max = null, score = null, due = null, sub = null, on = null;
            if (!err) { en = this._enrollmentFor(v, ctx); if (en.error) err = en.error; }
            var assessmentId = v.assessment_id.toLowerCase();
            if (!err && !/^[a-z0-9._-]{1,64}$/.test(assessmentId)) err = 'Use a stable assessment ID of up to 64 letters, numbers, dots, dashes or underscores.';
            if (!err && ctx.legacyAssessments[en.id]) err = 'This enrollment has assessments without IDs. Ask a GABAY admin to assign their existing IDs before importing.';
            if (!err) {
                type = v.type.toLowerCase();
                if (!this.ASSESSMENT_TYPES[type]) err = 'Type "' + v.type + '" must be quiz, exam, project or activity.';
            }
            if (!err && v.title.length > 100) err = 'Title is longer than 100 characters.';
            if (!err) { max = this._num(v.max_score); if (max === null || max <= 0) err = 'Max score "' + v.max_score + '" must be a number above 0.'; }
            if (!err) { due = this._date(v.due_date); if (!due) err = 'Due date "' + v.due_date + '" is not a date. Use yyyy-mm-dd, e.g. 2026-10-09.'; }
            if (!err) err = this._dateInRange('Due date', due, ctx, true);
            if (!err) { sub = this._yesNo(v.submitted, null); if (sub === null) err = 'Submitted "' + v.submitted + '" must be Y or N.'; }
            if (!err && sub) {
                score = this._num(v.score);
                if (v.score === '') err = 'Score is required when submitted is Y.';
                else if (score === null) err = 'Score "' + v.score + '" is not a number.';
                else if (score < 0) err = 'Score ' + v.score + ' cannot be below 0.';
                else if (score > max) err = 'Score ' + v.score + ' is more than the max score ' + v.max_score + '.';
            }
            if (!err && sub) {
                if (v.submitted_on === '') err = 'Submitted on is required when submitted is Y (yyyy-mm-dd hh:mm).';
                else {
                    on = this._dateTime(v.submitted_on);
                    if (!on) err = 'Submitted on "' + v.submitted_on + '" is not a date and time. Use yyyy-mm-dd hh:mm, e.g. 2026-10-07 21:47.';
                    else if (on.substring(0, 10) > ctx.today) err = 'Submitted on ' + on + ' is in the future.';
                }
            }
            if (!err && !sub) {
                var s0 = this._num(v.score);
                if (v.score !== '' && s0 !== 0) err = 'Score must be blank (or 0) when submitted is N.';
            }
            var k = en && en.id ? en.id + '|' + assessmentId : '';
            if (!err && keys[k]) err = 'Same enrollment and assessment ID as line ' + keys[k] + '.';
            if (err) { this._reject(result, r, err); continue; }
            keys[k] = r.line;
            result.rows.push({ line: r.line, fields: this._stagingFields(v, {
                assessment_id: assessmentId, type: type, max_score: String(max), score: sub ? String(score) : '', due_date: due,
                submitted: sub ? 'true' : 'false', submitted_on: sub ? on : '', submitted_on_utc: sub ? this._manilaToUtc(on) : '',
                enrollment_ref: en.id }) });
        }
    },

    // Attendance and assessments attach only to a student already on an uploaded roster for that
    // course and section (this term), and only for the section's instructor or a GABAY admin.
    _enrollmentFor: function (v, ctx) {
        var owner = ctx.owners[v.course_code + '|' + v.section];
        if (!owner) return { error: 'No approved teaching assignment for this course, section and term.' };
        if (!ctx.isAdmin && owner !== ctx.uploader) return { error: 'This section is assigned to another instructor.' };
        var en = ctx.enrollments[v.student_id + '|' + v.course_code + '|' + v.section];
        if (!en) {
            if (!ctx.students[v.student_id]) return { error: 'Student ' + v.student_id + ' is not on any uploaded roster. Upload the class roster first.' };
            return { error: v.student_id + ' is not on the roster for ' + v.course_code + ' ' + v.section + ' (' + ctx.term + '). Upload the class roster first.' };
        }
        return en;
    },

    _required: function (v, type) {
        var T = GabayUpload.TEMPLATES[type], missing = [];
        for (var i = 0; i < T.columns.length; i++) {
            var c = T.columns[i];
            if (!T.optional[c] && v[c] === '') missing.push(c);
        }
        if (missing.length) return 'Missing ' + missing.join(', ') + '.';
        if (/^example/i.test(v.student_id)) return 'This is the template\'s example row (' + v.student_id + '). Delete it from your file.';
        return '';
    },

    _reject: function (result, row, reason) {
        result.errors.push({ line: row.line, student_id: row.values.student_id || '', reason: reason, raw: row.raw });
        result.rows.push({ line: row.line, fields: this._stagingFields(row.values, {}), error: reason });
    },

    _stagingFields: function (values, extra) {
        var out = {};
        for (var k in values) out[k] = values[k];
        for (var e in extra) out[e] = extra[e];
        return out;
    },

    // ================================================================== loading into target tables

    // Counts after the transform map ran. Rows the transform itself rejected become Upload Errors too.
    _transformCounts: function (setId, staging, b, result) {
        var c = { created: 0, updated: 0, unchanged: 0 };
        var st = new GlideRecord(staging);
        st.addQuery('sys_import_set', setId);
        st.addQuery('gabay_error', '');
        st.query();
        while (st.next()) {
            var state = st.getValue('sys_import_state');
            if (state === 'inserted') c.created++;
            else if (state === 'updated') c.updated++;
            else if (state === 'ignored' || state === 'skipped') c.unchanged++;
            else {
                result.errors.push({ line: parseInt(st.getValue('gabay_line'), 10), student_id: st.getValue('student_id'),
                    reason: 'Not saved (' + (state || 'not processed') + '): ' + (st.getValue('sys_import_state_comment') || 'no reason given by the import') + '.',
                    raw: '' });
            }
        }
        return c;
    },

    // Fallback without the transform map: same coalesce keys, written directly.
    _directWrite: function (type, setId, staging) {
        var st = new GlideRecord(staging);
        st.addQuery('sys_import_set', setId);
        st.addQuery('gabay_error', '');
        st.orderBy('gabay_line');
        st.query();
        while (st.next()) {
            var t, keys, vals;
            if (type === 'roster') {
                t = this.P + 'enrollment';
                keys = { student: st.getValue('student_ref'), course_code: st.getValue('course_code'),
                    section: st.getValue('section'), term: st.getValue('term') };
                vals = { instructor: st.getValue('instructor_ref') };
            } else if (type === 'attendance') {
                t = this.P + 'attendance';
                keys = { enrollment: st.getValue('enrollment_ref'), class_date: st.getValue('class_date') };
                vals = { status: st.getValue('status') };
            } else {
                t = this.P + 'assessment';
                keys = { enrollment: st.getValue('enrollment_ref'), source_id: st.getValue('assessment_id') };
                vals = { title: st.getValue('title'), assessment_type: st.getValue('type'), score: st.getValue('score'), max_score: st.getValue('max_score'),
                    due_date: st.getValue('due_date'), submitted: st.getValue('submitted'), submitted_on: st.getValue('submitted_on_utc') };
            }
            var gr = new GlideRecord(t);
            for (var k in keys) gr.addQuery(k, keys[k]);
            gr.setLimit(1);
            gr.query();
            var exists = gr.next();
            if (!exists) { gr.initialize(); for (var k2 in keys) gr.setValue(k2, keys[k2]); }
            for (var f in vals) gr.setValue(f, vals[f] || '');
            var state;
            if (!exists) state = gr.insert() ? 'inserted' : 'error';
            else if (!gr.changes()) state = 'ignored';
            else state = gr.update() ? 'updated' : 'error';
            st.setValue('sys_import_state', state);
            if (state === 'error') st.setValue('sys_import_state_comment', gr.getLastErrorMessage() || 'write failed');
            st.update();
        }
    },

    _saveError: function (b, e) {
        var g = new GlideRecord(this.P + 'upload_error');
        g.initialize();
        g.setValue('batch', b.getUniqueValue());
        g.setValue('line', e.line);
        g.setValue('student_id', (e.student_id || '').substring(0, 40));
        g.setValue('reason', e.reason.substring(0, 500));
        g.insert();
    },

    _finish: function (b, status, message) {
        b.setValue('status', status);
        b.setValue('message', (message || '').substring(0, 4000));
        b.setValue('finished_on', new GlideDateTime().getValue());
        b.update();
    },

    // ================================================================== reading the file

    // Returns { header: [...], rows: [{ line, values: {column: trimmed text}, raw }] }.
    _readFile: function (b, T) {
        var att = new GlideRecord('sys_attachment');
        att.addQuery('table_name', this.P + 'upload_batch');
        att.addQuery('table_sys_id', b.getUniqueValue());
        att.orderByDesc('sys_created_on');
        att.setLimit(1);
        att.query();
        if (!att.next()) this._userError('No file is attached to this upload.');
        var ext = this._ext(att.getValue('file_name'));
        var table = ext === 'xlsx' ? this._readXlsx(att) : (ext === 'csv' ? this._readCsv(att) : null);
        if (!table) this._userError('Upload a .csv or .xlsx file made from the GABAY template.');
        if (!table.header.length) this._userError('The file is empty.');

        // header row: names compared without case, spaces or a leading BOM; extra columns are ignored
        var index = {};
        for (var h = 0; h < table.header.length; h++) {
            var name = String(table.header[h] || '').replace(/^﻿/, '').trim().toLowerCase().replace(/\s+/g, '_');
            if (name && index[name] === undefined) index[name] = h;
        }
        var missing = [];
        for (var c = 0; c < T.columns.length; c++) if (index[T.columns[c]] === undefined && !T.optional[T.columns[c]]) missing.push(T.columns[c]);
        if (missing.length) {
            this._userError('This is not a ' + T.label.toLowerCase() + ' file: the header row is missing ' + missing.join(', ') +
                '. Download the ' + T.label.toLowerCase() + ' template and keep its first row as it is.');
        }

        var rows = [];
        for (var i = 0; i < table.data.length; i++) {
            var cells = table.data[i].cells, values = {}, blank = true;
            for (var k = 0; k < T.columns.length; k++) {
                var col = T.columns[k];
                var raw = index[col] === undefined ? '' : cells[index[col]];
                var val = raw === null || raw === undefined ? '' : String(raw).trim();
                if (val !== '') blank = false;
                values[col] = val;
            }
            if (blank) continue; // empty lines are skipped, not rejected
            rows.push({ line: table.data[i].line, values: values, raw: cells.join(',').substring(0, 2000) });
        }
        if (!rows.length) this._userError('The file has a header row but no data lines.');
        if (rows.length > this.MAX_LINES) this._userError('The file has ' + rows.length + ' lines; the limit is ' + this.MAX_LINES + '. Split it by section.');
        return { header: table.header, rows: rows };
    },

    _readCsv: function (att) {
        var text = new GlideSysAttachment().getContent(att) || '';
        var all = this.parseCsv(text);
        if (!all.length) return { header: [], data: [] };
        var data = [];
        for (var i = 1; i < all.length; i++) data.push({ line: all[i].line, cells: all[i].cells });
        return { header: all[0].cells, data: data };
    },

    // RFC 4180 CSV (commas, double quotes, CRLF or LF, quoted line breaks). Returns [{ line, cells }],
    // where line is the file line number the record starts on (1 = header).
    parseCsv: function (text) {
        var out = [], row = [], cell = '', q = false, line = 1, start = 1;
        text = String(text).replace(/^﻿/, '');
        for (var i = 0; i < text.length; i++) {
            var ch = text.charAt(i);
            if (q) {
                if (ch === '"' && text.charAt(i + 1) === '"') { cell += '"'; i++; }
                else if (ch === '"') q = false;
                else { if (ch === '\n') line++; cell += ch; }
            } else if (ch === '"') q = true;
            else if (ch === ',') { row.push(cell); cell = ''; }
            else if (ch === '\n') { row.push(cell); out.push({ line: start, cells: row }); row = []; cell = ''; line++; start = line; }
            else if (ch !== '\r') cell += ch;
        }
        if (cell !== '' || row.length) { row.push(cell); out.push({ line: start, cells: row }); }
        return out;
    },

    // First sheet that is not called "Instructions". Excel dates come back as text and are normalized later.
    _readXlsx: function (att) {
        var p = new sn_impex.GlideExcelParser();
        p.setNullToEmpty(true);
        var sheets = [];
        var probe = new sn_impex.GlideExcelParser();
        if (probe.parse(new GlideSysAttachment().getContentStream(att.getUniqueValue()))) sheets = probe.getSheetNames() || [];
        probe.close();
        for (var s = 0; s < sheets.length; s++) {
            if (String(sheets[s]).toLowerCase() !== 'instructions') { p.setSheetName(String(sheets[s])); break; }
        }
        if (!p.parse(new GlideSysAttachment().getContentStream(att.getUniqueValue()))) {
            this._userError('The Excel file could not be read: ' + (p.getErrorMessage() || 'unknown reason') + '. Save it again as .xlsx or .csv.');
        }
        var header = p.getColumnHeaders() || [];
        var headerList = [];
        for (var h = 0; h < header.length; h++) headerList.push(String(header[h]));
        var data = [], line = 1;
        while (p.next()) {
            line++;
            var obj = p.getRow(), cells = [];
            for (var c = 0; c < headerList.length; c++) {
                var v = obj[headerList[c]];
                cells.push(v === null || v === undefined ? '' : String(v));
            }
            data.push({ line: line, cells: cells });
        }
        p.close();
        return { header: headerList, data: data };
    },

    // ================================================================== value helpers

    _int: function (s) {
        var n = this._num(s);
        return n !== null && Math.floor(n) === n ? n : null;
    },

    _num: function (s) {
        if (s === null || s === undefined || String(s).trim() === '') return null;
        var t = String(s).trim();
        if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
        return parseFloat(t);
    },

    // Y/N (also yes/no, true/false, 1/0). Blank returns `blank`. Anything else returns null.
    _yesNo: function (s, blank) {
        var t = String(s || '').trim().toLowerCase();
        if (t === '') return blank;
        if (t === 'y' || t === 'yes' || t === 'true' || t === '1') return true;
        if (t === 'n' || t === 'no' || t === 'false' || t === '0') return false;
        return null;
    },

    // yyyy-mm-dd, yyyy/mm/dd, m/d/yyyy (Philippine and US order) or an Excel serial number; a time part
    // of 00:00(:00) from Excel is allowed. Returns 'yyyy-mm-dd' or null.
    _date: function (s) {
        var t = String(s || '').trim(), y, m, d, mm;
        if ((mm = t.match(/^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})(?:[ T]00:00(?::00(?:\.0+)?)?)?$/))) { y = +mm[1]; m = +mm[2]; d = +mm[3]; }
        else if ((mm = t.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?: 00:00(?::00)?)?$/))) { m = +mm[1]; d = +mm[2]; y = +mm[3]; }
        else if ((mm = t.match(/^(\d{5})(?:\.0+)?$/))) {
            var dt = new Date(Date.UTC(1899, 11, 30) + parseInt(mm[1], 10) * 86400000);
            y = dt.getUTCFullYear(); m = dt.getUTCMonth() + 1; d = dt.getUTCDate();
        } else return null;
        var chk = new Date(Date.UTC(y, m - 1, d));
        if (chk.getUTCFullYear() !== y || chk.getUTCMonth() !== m - 1 || chk.getUTCDate() !== d || y < 2000) return null;
        return y + '-' + this._pad(m) + '-' + this._pad(d);
    },

    // Date and time in Manila local time: 'yyyy-mm-dd hh:mm[:ss]' (or m/d/yyyy hh:mm, or an Excel serial
    // with a fraction). Returns 'yyyy-mm-dd hh:mm:ss' (still local) or null.
    _dateTime: function (s) {
        var t = String(s || '').trim(), mm, date, hh = 0, mi = 0, ss = 0;
        if ((mm = t.match(/^(\S+)[ T](\d{1,2}):(\d{2})(?::(\d{2}))?(?:\.\d+)?$/))) {
            date = this._date(mm[1]); hh = +mm[2]; mi = +mm[3]; ss = mm[4] ? +mm[4] : 0;
        } else if ((mm = t.match(/^(\d{5})\.(\d+)$/))) {
            date = this._date(mm[1]);
            var secs = Math.round(parseFloat('0.' + mm[2]) * 86400);
            hh = Math.floor(secs / 3600); mi = Math.floor((secs % 3600) / 60); ss = secs % 60;
        } else return null;
        if (!date || hh > 23 || mi > 59 || ss > 59) return null;
        return date + ' ' + this._pad(hh) + ':' + this._pad(mi) + ':' + this._pad(ss);
    },

    _dateInRange: function (label, date, ctx, futureOk) {
        if (!futureOk && date > ctx.today) return label + ' ' + date + ' is in the future.';
        if (ctx.window && (date < ctx.window[0] || date > ctx.window[1])) {
            return label + ' ' + date + ' is outside ' + ctx.term + ' (' + ctx.window[0] + ' to ' + ctx.window[1] + ').';
        }
        return '';
    },

    // "1st Sem AY 2026-2027" -> Aug 1 2026 to Jan 31 2027; "2nd Sem ..." -> Jan 1 to Jun 30 2027;
    // "Summer AY 2026-2027" -> Jun 1 to Aug 31 2027. A custom active term needs configured dates.
    _termWindow: function (term) {
        if (term === GabayUpload.activeTerm()) {
            var start = gs.getProperty(this.P.slice(0, -1) + '.active_term_start', '');
            var end = gs.getProperty(this.P.slice(0, -1) + '.active_term_end', '');
            if (start || end) {
                start = this._date(start);
                end = this._date(end);
                if (!start || !end || start > end) this._userError('The active term needs a valid start and end date. Ask a GABAY admin.');
                return [start, end];
            }
        }
        var m = String(term).match(/^(1st|2nd)\s+Sem\s+AY\s+(\d{4})-(\d{4})$/i) || String(term).match(/^(Summer)\s+AY\s+(\d{4})-(\d{4})$/i);
        if (!m) this._userError('Set the active term dates or use the standard semester term name.');
        var y1 = m[2], y2 = m[3], kind = m[1].toLowerCase();
        if (kind === '1st') return [y1 + '-08-01', y2 + '-01-31'];
        if (kind === '2nd') return [y2 + '-01-01', y2 + '-06-30'];
        return [y2 + '-06-01', y2 + '-08-31'];
    },

    _manilaToUtc: function (local) {
        var p = local.match(/^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})$/);
        var ms = Date.UTC(+p[1], +p[2] - 1, +p[3], +p[4], +p[5], +p[6]) - this.TZ_OFFSET_HOURS * 3600000;
        var d = new Date(ms);
        return d.getUTCFullYear() + '-' + this._pad(d.getUTCMonth() + 1) + '-' + this._pad(d.getUTCDate()) + ' ' +
            this._pad(d.getUTCHours()) + ':' + this._pad(d.getUTCMinutes()) + ':' + this._pad(d.getUTCSeconds());
    },

    _todayManila: function () {
        var g = new GlideDateTime();
        g.addSeconds(this.TZ_OFFSET_HOURS * 3600);
        return g.getValue().substring(0, 10);
    },

    _pad: function (n) { return (n < 10 ? '0' : '') + n; },
    _ext: function (name) { var m = String(name || '').toLowerCase().match(/\.([a-z0-9]+)$/); return m ? m[1] : ''; },
    _userError: function (msg) { var e = new Error(msg); e.gabayUser = true; throw e; },

    type: 'GabayUpload',
};
