import '@servicenow/sdk/global'
import {
    Table,
    StringColumn,
    ReferenceColumn,
    IntegerColumn,
    ChoiceColumn,
    DateTimeColumn,
    BooleanColumn,
    MultiLineTextColumn,
    Form,
    List,
    default_view,
} from '@servicenow/sdk/core'

// Phase 8: student data comes only from teacher uploads.
//
// Upload Batch: one row per uploaded file. The file is attached to the batch. GabayUpload reads it in
// the background (script action on x_2252533_gabay.upload.queued), so the batch carries a Status.
// Upload Error: one row per rejected line, with the reason in plain language.
// Three staging tables (Import Set Row tables) hold the file's lines for the transform maps in
// src/fluent/upload/import-maps.now.ts.

export const DEFAULT_TERM = '1st Sem AY 2026-2027'

export const x_2252533_gabay_upload_batch = Table({
    name: 'x_2252533_gabay_upload_batch',
    label: 'Upload Batch',
    display: 'number',
    audit: true,
    autoNumber: { prefix: 'UPB', number: 1000, numberOfDigits: 7 },
    schema: {
        number: StringColumn({ label: 'Number', maxLength: 40, readOnly: true, default: 'javascript:global.getNextObjNumberPadded();' }),
        upload_type: ChoiceColumn({
            label: 'Template',
            mandatory: true,
            dropdown: 'dropdown_without_none',
            default: 'roster',
            choices: {
                roster: { label: 'Class roster', sequence: 10 },
                attendance: { label: 'Attendance', sequence: 20 },
                assessment: { label: 'Assessments', sequence: 30 },
            },
        }),
        term: StringColumn({ label: 'Term', maxLength: 40, mandatory: true, default: "javascript:gs.getProperty('x_2252533_gabay.active_term', '1st Sem AY 2026-2027');" }),
        status: ChoiceColumn({
            label: 'Status',
            mandatory: true,
            dropdown: 'dropdown_without_none',
            default: 'processing',
            readOnly: true,
            choices: {
                processing: { label: 'Processing', sequence: 10 },
                complete: { label: 'Complete', sequence: 20 },
                failed: { label: 'Failed', sequence: 30 },
                partial: { label: 'Complete with errors', sequence: 40 },
            },
        }),
        uploaded_by: ReferenceColumn({
            label: 'Uploaded by',
            referenceTable: 'sys_user',
            default: 'javascript:gs.getUserID()',
            readOnly: true,
        }),
        file_name: StringColumn({ label: 'File name', maxLength: 255, readOnly: true }),
        validation_only: BooleanColumn({ label: 'Validation preview', default: false, readOnly: true }),
        rows_total: IntegerColumn({ label: 'Lines read', readOnly: true }),
        rows_created: IntegerColumn({ label: 'Created', readOnly: true }),
        rows_updated: IntegerColumn({ label: 'Updated', readOnly: true }),
        rows_unchanged: IntegerColumn({ label: 'Unchanged', readOnly: true }),
        rows_rejected: IntegerColumn({ label: 'Rejected', readOnly: true }),
        students_created: IntegerColumn({ label: 'Students created', readOnly: true }),
        students_updated: IntegerColumn({ label: 'Students updated', readOnly: true }),
        message: MultiLineTextColumn({ label: 'Message', maxLength: 4000, readOnly: true }),
        import_set: ReferenceColumn({ label: 'Import set', referenceTable: 'sys_import_set', readOnly: true }),
        method: ChoiceColumn({
            label: 'Loaded with',
            dropdown: 'dropdown_with_none',
            readOnly: true,
            choices: {
                transform: { label: 'Import Set transform map', sequence: 10 },
                direct: { label: 'Direct write (fallback)', sequence: 20 },
            },
        }),
        finished_on: DateTimeColumn({ label: 'Finished on', readOnly: true }),
        payload_purged_on: DateTimeColumn({ label: 'Upload data purged on', readOnly: true }),
        // One-time ID from scripts/run-upload.mjs: if the CLI sends the same script twice, the second copy
        // finds this batch and does nothing (prevents two loads of one file running at the same time).
        request_id: StringColumn({ label: 'Request ID', maxLength: 40, readOnly: true }),
        processing_token: StringColumn({ label: 'Worker claim', maxLength: 40, readOnly: true }),
    },
    index: [{ name: 'gabay_upload_request_unique', element: ['uploaded_by', 'request_id'], unique: true }],
})

Form({
    table: 'x_2252533_gabay_upload_batch',
    view: default_view,
    sections: [
        {
            caption: 'Upload',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'number', type: 'table_field' },
                        { field: 'upload_type', type: 'table_field' },
                        { field: 'term', type: 'table_field' },
                        { field: 'file_name', type: 'table_field' },
                        { field: 'validation_only', type: 'table_field' },
                        { field: 'uploaded_by', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'status', type: 'table_field' },
                        { field: 'sys_created_on', type: 'table_field' },
                        { field: 'finished_on', type: 'table_field' },
                        { field: 'method', type: 'table_field' },
                        { field: 'import_set', type: 'table_field' },
                    ],
                },
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'rows_total', type: 'table_field' },
                        { field: 'rows_created', type: 'table_field' },
                        { field: 'rows_updated', type: 'table_field' },
                        { field: 'rows_unchanged', type: 'table_field' },
                        { field: 'rows_rejected', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'students_created', type: 'table_field' },
                        { field: 'students_updated', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [{ field: 'message', type: 'table_field' }],
                },
            ],
        },
    ],
})

List({
    table: 'x_2252533_gabay_upload_batch',
    view: default_view,
    columns: ['number', 'upload_type', 'term', 'file_name', 'uploaded_by', 'status', 'rows_total', 'rows_created',
        'rows_updated', 'rows_unchanged', 'rows_rejected', 'sys_created_on'],
})

export const x_2252533_gabay_upload_error = Table({
    name: 'x_2252533_gabay_upload_error',
    label: 'Upload Error',
    display: 'reason',
    schema: {
        batch: ReferenceColumn({ label: 'Upload batch', referenceTable: 'x_2252533_gabay_upload_batch', mandatory: true }),
        line: IntegerColumn({ label: 'Line' }),
        student_id: StringColumn({ label: 'Student ID', maxLength: 40 }),
        reason: StringColumn({ label: 'Reason', maxLength: 500 }),
        raw: MultiLineTextColumn({ label: 'Line as uploaded', maxLength: 2000 }),
    },
})

Form({
    table: 'x_2252533_gabay_upload_error',
    view: default_view,
    sections: [
        {
            caption: 'Rejected line',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'batch', type: 'table_field' },
                        { field: 'line', type: 'table_field' },
                        { field: 'student_id', type: 'table_field' },
                        { field: 'reason', type: 'table_field' },
                        { field: 'raw', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

List({
    table: 'x_2252533_gabay_upload_error',
    view: default_view,
    columns: ['batch', 'line', 'student_id', 'reason'],
})

// ---------- staging (Import Set Row) tables ----------
// Every column is text, as uploaded (normalized by GabayUpload). The *_ref columns are sys_ids that
// GabayUpload resolved after validation; gabay_error is set on rejected lines so the transform skips them.
// (Fluent files allow only literal objects, so the shared columns are repeated in each table.)

export const x_2252533_gabay_imp_roster = Table({
    name: 'x_2252533_gabay_imp_roster',
    label: 'Import: class roster',
    extends: 'sys_import_set_row',
    schema: {
        gabay_batch: StringColumn({ label: 'Upload batch', maxLength: 32 }),
        gabay_line: IntegerColumn({ label: 'Line' }),
        gabay_error: StringColumn({ label: 'Rejected because', maxLength: 500 }),
        student_id: StringColumn({ label: 'student_id', maxLength: 40 }),
        course_code: StringColumn({ label: 'course_code', maxLength: 40 }),
        section: StringColumn({ label: 'section', maxLength: 40 }),
        term: StringColumn({ label: 'term', maxLength: 40 }),
        first_name: StringColumn({ label: 'first_name', maxLength: 100 }),
        last_name: StringColumn({ label: 'last_name', maxLength: 100 }),
        email: StringColumn({ label: 'email', maxLength: 100 }),
        program: StringColumn({ label: 'program', maxLength: 100 }),
        year_level: StringColumn({ label: 'year_level', maxLength: 10 }),
        adviser_email: StringColumn({ label: 'adviser_email', maxLength: 100 }),
        ai_consent: StringColumn({ label: 'ai_consent', maxLength: 10 }),
        student_ref: StringColumn({ label: 'Student sys_id', maxLength: 32 }),
        instructor_ref: StringColumn({ label: 'Instructor sys_id', maxLength: 32 }),
    },
})

export const x_2252533_gabay_imp_attendance = Table({
    name: 'x_2252533_gabay_imp_attendance',
    label: 'Import: attendance',
    extends: 'sys_import_set_row',
    schema: {
        gabay_batch: StringColumn({ label: 'Upload batch', maxLength: 32 }),
        gabay_line: IntegerColumn({ label: 'Line' }),
        gabay_error: StringColumn({ label: 'Rejected because', maxLength: 500 }),
        student_id: StringColumn({ label: 'student_id', maxLength: 40 }),
        course_code: StringColumn({ label: 'course_code', maxLength: 40 }),
        section: StringColumn({ label: 'section', maxLength: 40 }),
        term: StringColumn({ label: 'term', maxLength: 40 }),
        class_date: StringColumn({ label: 'class_date', maxLength: 20 }),
        status: StringColumn({ label: 'status', maxLength: 20 }),
        enrollment_ref: StringColumn({ label: 'Enrollment sys_id', maxLength: 32 }),
    },
})

export const x_2252533_gabay_imp_assessment = Table({
    name: 'x_2252533_gabay_imp_assessment',
    label: 'Import: assessments',
    extends: 'sys_import_set_row',
    schema: {
        gabay_batch: StringColumn({ label: 'Upload batch', maxLength: 32 }),
        gabay_line: IntegerColumn({ label: 'Line' }),
        gabay_error: StringColumn({ label: 'Rejected because', maxLength: 500 }),
        student_id: StringColumn({ label: 'student_id', maxLength: 40 }),
        course_code: StringColumn({ label: 'course_code', maxLength: 40 }),
        section: StringColumn({ label: 'section', maxLength: 40 }),
        term: StringColumn({ label: 'term', maxLength: 40 }),
        type: StringColumn({ label: 'type', maxLength: 20 }),
        title: StringColumn({ label: 'title', maxLength: 100 }),
        score: StringColumn({ label: 'score', maxLength: 20 }),
        max_score: StringColumn({ label: 'max_score', maxLength: 20 }),
        due_date: StringColumn({ label: 'due_date', maxLength: 20 }),
        submitted: StringColumn({ label: 'submitted', maxLength: 10 }),
        submitted_on: StringColumn({ label: 'submitted_on (local)', maxLength: 30 }),
        submitted_on_utc: StringColumn({ label: 'submitted_on (UTC)', maxLength: 30 }),
        assessment_id: StringColumn({ label: 'assessment_id', maxLength: 64 }),
        enrollment_ref: StringColumn({ label: 'Enrollment sys_id', maxLength: 32 }),
    },
})
