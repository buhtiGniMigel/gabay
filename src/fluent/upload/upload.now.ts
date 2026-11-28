import '@servicenow/sdk/global'
import { ImportSet, ScriptInclude, ScriptAction, Record } from '@servicenow/sdk/core'

// Phase 8: teacher uploads. GabayUpload (src/server/upload/GabayUpload.server.js) reads the file, checks
// every line and fills the staging tables; these three transform maps load the accepted lines into the
// target tables. Coalesce keys make a re-upload update the same records instead of adding new ones.
// Lines GabayUpload rejected carry gabay_error and are skipped by the onBefore script.

ScriptInclude({
    $id: Now.ID['si_gabay_upload'],
    name: 'GabayUpload',
    apiName: 'x_2252533_gabay.GabayUpload',
    accessibleFrom: 'package_private',
    active: true,
    description: 'Reads teacher uploads (class roster, attendance, assessments), validates each line and loads them through Import Set transform maps.',
    script: Now.include('../../server/upload/GabayUpload.server.js'),
})

// ---------- background processing ----------
Record({
    $id: Now.ID['event_upload_queued'],
    table: 'sysevent_register',
    data: {
        suffix: 'upload.queued',
        event_name: 'x_2252533_gabay.upload.queued',
        table: 'x_2252533_gabay_upload_batch',
        fired_by: 'GabayUpload.createBatch (portal page "Upload class records"); parm1 = template, parm2 = uploader sys_id',
        description: 'A teacher uploaded a class records file; process it in the background.',
    },
})

ScriptAction({
    $id: Now.ID['sa_process_upload'],
    name: 'GABAY - Process upload batch',
    active: true,
    eventName: 'x_2252533_gabay.upload.queued',
    description: 'Runs one Upload Batch: validates every line, loads accepted lines, records rejected lines and totals.',
    script: `new x_2252533_gabay.GabayUpload().process(current.getUniqueValue());`,
})

// ---------- transform maps ----------
const SKIP_REJECTED = `(function runTransformScript(source, map, log, target) {
    // GabayUpload already rejected this line (reason saved as an Upload Error)
    if (source.getValue('gabay_error')) ignore = true;
})(source, map, log, target);`

ImportSet({
    $id: Now.ID['ism_roster'],
    name: 'GABAY - Class roster to Enrollment',
    sourceTable: 'x_2252533_gabay_imp_roster',
    targetTable: 'x_2252533_gabay_enrollment',
    active: true,
    runBusinessRules: true,
    enforceMandatoryFields: 'onlyMappedFields',
    copyEmptyFields: false,
    createOnEmptyCoalesce: true,
    fields: {
        // The user account and the Student are created or updated by GabayUpload before this map runs;
        // student_ref and instructor_ref are their sys_ids.
        student: { sourceField: 'student_ref', coalesce: true, referenceValueField: 'sys_id' },
        course_code: { sourceField: 'course_code', coalesce: true, coalesceCaseSensitive: true },
        section: { sourceField: 'section', coalesce: true, coalesceCaseSensitive: true },
        term: { sourceField: 'term', coalesce: true, coalesceCaseSensitive: true },
        instructor: { sourceField: 'instructor_ref', referenceValueField: 'sys_id' },
    },
    scripts: [{ $id: Now.ID['ism_roster_skip'], active: true, order: 100, when: 'onBefore', script: SKIP_REJECTED }],
})

ImportSet({
    $id: Now.ID['ism_attendance'],
    name: 'GABAY - Attendance',
    sourceTable: 'x_2252533_gabay_imp_attendance',
    targetTable: 'x_2252533_gabay_attendance',
    active: true,
    runBusinessRules: true,
    enforceMandatoryFields: 'onlyMappedFields',
    copyEmptyFields: false,
    createOnEmptyCoalesce: true,
    fields: {
        enrollment: { sourceField: 'enrollment_ref', coalesce: true, referenceValueField: 'sys_id' },
        class_date: { sourceField: 'class_date', coalesce: true, dateFormat: 'yyyy-MM-dd' },
        status: { sourceField: 'status', choiceAction: 'reject' },
    },
    scripts: [{ $id: Now.ID['ism_attendance_skip'], active: true, order: 100, when: 'onBefore', script: SKIP_REJECTED }],
})

ImportSet({
    $id: Now.ID['ism_assessment'],
    name: 'GABAY - Assessments',
    sourceTable: 'x_2252533_gabay_imp_assessment',
    targetTable: 'x_2252533_gabay_assessment',
    active: true,
    runBusinessRules: true,
    enforceMandatoryFields: 'onlyMappedFields',
    // A re-upload that changes submitted to N must clear the old score
    copyEmptyFields: true,
    createOnEmptyCoalesce: true,
    fields: {
        enrollment: { sourceField: 'enrollment_ref', coalesce: true, referenceValueField: 'sys_id' },
        title: { sourceField: 'title', coalesce: true },
        assessment_type: { sourceField: 'type', choiceAction: 'reject' },
        score: 'score',
        max_score: 'max_score',
        due_date: { sourceField: 'due_date', dateFormat: 'yyyy-MM-dd' },
        submitted: 'submitted',
    },
    // submitted_on is set here, not by a field map: GabayUpload already converted the teacher's Manila
    // time to UTC, and a field map would read it again in the transform user's time zone.
    runScript: true,
    script: `(function transformRow(source, target, map, log, isUpdate) {
    target.setValue('submitted_on', source.getValue('submitted_on_utc') || '');
})(source, target, map, log, action === 'update');`,
    scripts: [{ $id: Now.ID['ism_assessment_skip'], active: true, order: 100, when: 'onBefore', script: SKIP_REJECTED }],
})

// The three .xlsx templates as base64 (generated by scripts/make-templates.mjs), for the portal downloads.
ScriptInclude({
    $id: Now.ID['si_gabay_templates'],
    name: 'GabayTemplates',
    apiName: 'x_2252533_gabay.GabayTemplates',
    accessibleFrom: 'package_private',
    active: true,
    description: 'Serves the GABAY upload templates (.xlsx). Generated file; edit scripts/make-templates.mjs instead.',
    script: Now.include('../../server/upload/GabayTemplates.server.js'),
})
