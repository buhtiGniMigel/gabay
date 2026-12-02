import '@servicenow/sdk/global'
import {
    Table,
    ReferenceColumn,
    ChoiceColumn,
    MultiLineTextColumn,
    StringColumn,
    IntegerColumn,
    DateTimeColumn,
    Form,
    List,
    Formatter,
    AnnotationType,
    default_view,
} from '@servicenow/sdk/core'

// The adviser's work item. Extends Task for number, state, assignment, work notes and SLAs.
export const x_2252533_gabay_at_risk_case = Table({
    name: 'x_2252533_gabay_at_risk_case',
    label: 'At-Risk Case',
    extends: 'task',
    audit: true,
    autoNumber: { prefix: 'GCS', number: 1000, numberOfDigits: 7 },
    schema: {
        student: ReferenceColumn({
            label: 'Student',
            referenceTable: 'x_2252533_gabay_student',
            mandatory: true,
        }),
        latest_snapshot: ReferenceColumn({
            label: 'Latest snapshot',
            referenceTable: 'x_2252533_gabay_risk_snapshot',
        }),
        term: StringColumn({ label: 'Case term', maxLength: 40, readOnly: true }),
        open_case_key: StringColumn({ label: 'Open case key', maxLength: 80, readOnly: true }),
        program_at_open: StringColumn({ label: 'Program at opening', maxLength: 100, readOnly: true }),
        concern_received_on: DateTimeColumn({ label: 'Latest concern received', readOnly: true }),
        concern_acknowledged_on: DateTimeColumn({ label: 'Concerns acknowledged through', readOnly: true }),
        source: ChoiceColumn({
            label: 'Source',
            dropdown: 'dropdown_without_none',
            default: 'auto',
            choices: {
                auto: { label: 'Automatic scan', sequence: 10 },
                faculty: { label: 'Faculty concern', sequence: 20 },
                self: { label: 'Self-referral', sequence: 30 },
            },
        }),
        // Phase 7c: one open case per student. A later portal submission from a different source is
        // added as a Case Note and its source is listed here; 'source' keeps the first one.
        additional_sources: StringColumn({ label: 'Also raised by', maxLength: 200, readOnly: true }),
        // Phase 7c: what the portal form was about (faculty concern or self-referral). Empty for scan cases.
        concern_category: ChoiceColumn({
            label: 'Concern category',
            dropdown: 'dropdown_with_none',
            choices: {
                coursework: { label: 'Coursework', sequence: 10 },
                attendance: { label: 'Attendance', sequence: 20 },
                wellbeing: { label: 'Wellbeing', sequence: 30 },
                finances: { label: 'Finances', sequence: 40 },
                other: { label: 'Other', sequence: 50 },
            },
        }),
        risk_level: ChoiceColumn({
            label: 'Risk level',
            dropdown: 'dropdown_with_none',
            choices: {
                low: { label: 'Low', sequence: 10 },
                medium: { label: 'Medium', sequence: 20 },
                high: { label: 'High', sequence: 30 },
                insufficient: { label: 'Insufficient evidence', sequence: 40 },
                stale: { label: 'Stale evidence', sequence: 50 },
            },
        }),
        // Copied from the latest snapshot by the risk scan, so lists can sort on it (Priority, then score).
        risk_score: IntegerColumn({ label: 'Risk score', min: 0, max: 100, readOnly: true }),
        risk_evidence: MultiLineTextColumn({ label: 'Latest scan evidence', maxLength: 4000, readOnly: true }),
        course_evidence_coverage: MultiLineTextColumn({ label: 'Evidence by enrolled class', maxLength: 8000, readOnly: true }),
        ai_summary_evidence_on: DateTimeColumn({ label: 'Summary based on scan from', readOnly: true }),
        ai_queued_on: DateTimeColumn({ label: 'AI work queued on', readOnly: true, default: 'javascript:gs.nowDateTime();' }),
        ai_summary_log: ReferenceColumn({ label: 'Summary audit entry', referenceTable: 'x_2252533_gabay_ai_log', readOnly: true }),
        summary_feedback: ChoiceColumn({
            label: 'Feedback on this summary', dropdown: 'dropdown_with_none',
            choices: {
                accepted: { label: 'Accurate and useful', sequence: 10 },
                needs_correction: { label: 'Needs correction', sequence: 20 },
                rejected: { label: 'Did not use', sequence: 30 },
            },
        }),
        suggested_service_selection: ChoiceColumn({
            label: 'Used a suggested service', dropdown: 'dropdown_with_none', readOnly: true,
            choices: { yes: { label: 'Yes', sequence: 10 }, no: { label: 'No', sequence: 20 } },
        }),
        ai_summary: MultiLineTextColumn({ label: 'AI summary', maxLength: 4000 }),
        ai_recommendations: MultiLineTextColumn({ label: 'AI recommendations', maxLength: 4000 }),
        ai_status: ChoiceColumn({
            label: 'AI status',
            dropdown: 'dropdown_without_none',
            default: 'pending',
            choices: {
                pending: { label: 'Pending', sequence: 10 },
                generated: { label: 'Generated', sequence: 20 },
                fallback: { label: 'Fallback (template)', sequence: 30 },
                error: { label: 'Error', sequence: 40 },
                processing: { label: 'Processing (AI call running)', sequence: 50 },
            },
        }),
        // AI lock (Phase 8): set by GabayAI while one process calls Gemini for this case, so the queue
        // worker, the case-create rule and the Generate button never call it at the same time.
        // A lock older than 5 minutes counts as abandoned.
        ai_lock_token: StringColumn({ label: 'AI lock token', maxLength: 40, readOnly: true }),
        ai_locked_on: DateTimeColumn({ label: 'AI locked on', readOnly: true }),
        // Busy (HTTP 429/503) or timed-out Gemini attempts since the last result; the template is used at 3.
        ai_busy_attempts: IntegerColumn({ label: 'AI busy attempts', min: 0, readOnly: true }),
        adviser_decision: ChoiceColumn({
            label: 'Adviser decision',
            dropdown: 'dropdown_with_none',
            choices: {
                confirmed: { label: 'Confirmed', sequence: 10 },
                dismissed: { label: 'Dismissed', sequence: 20 },
                needs_info: { label: 'Needs more info', sequence: 30 },
            },
        }),
        // Phase 7b: when the adviser first recorded a decision (confirmed, dismissed or needs info).
        // Set by the "GABAY - Validate adviser decision" rule; feeds "median days to adviser review".
        decided_on: DateTimeColumn({ label: 'Decided on', readOnly: true }),
        dismissal_reason: MultiLineTextColumn({ label: 'Dismissal reason', maxLength: 1000 }),
        // Adviser's pick when confirming (required for 'confirmed'); the referral is created for this service.
        selected_service: ReferenceColumn({
            label: 'Selected service',
            referenceTable: 'x_2252533_gabay_support_svc',
            referenceQualCondition: 'active=true',
        }),
        referral_creation_status: ChoiceColumn({ label: 'Referral creation', dropdown: 'dropdown_with_none', readOnly: true,
            choices: { pending: { label: 'Awaiting draft', sequence: 10 }, ready: { label: 'Draft created', sequence: 20 } },
        }),
        // For adviser use inside ServiceNow only.
        adviser_comment: MultiLineTextColumn({ label: 'Adviser comment for the referral', maxLength: 1000 }),
        follow_up_note: MultiLineTextColumn({ label: 'Follow-up or closure reason', maxLength: 1000 }),
        follow_up_lock: StringColumn({ label: 'Follow-up lock', maxLength: 40, readOnly: true }),
        follow_up_locked_on: DateTimeColumn({ label: 'Follow-up lock time', readOnly: true }),
    },
    index: [{ name: 'gabay_one_open_case_unique', element: 'open_case_key', unique: true }],
})

List({
    table: 'x_2252533_gabay_at_risk_case',
    view: default_view,
    columns: ['number', 'student', 'priority', 'risk_score', 'state', 'assigned_to', 'ai_status'],
})

// Keep the review workflow on one page even when the user's form tabs are enabled.
Form({
    table: 'x_2252533_gabay_at_risk_case',
    view: default_view,
    sections: [
        {
            caption: 'Case',
            content: [
                {
                    layout: 'one-column',
                    elements: [{ field: 'short_description', type: 'table_field' }],
                },
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'number', type: 'table_field' },
                        { field: 'student', type: 'table_field' },
                        { field: 'state', type: 'table_field' },
                        { field: 'assigned_to', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'priority', type: 'table_field' },
                        { field: 'risk_level', type: 'table_field' },
                        { field: 'risk_score', type: 'table_field' },
                        { field: 'latest_snapshot', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        {
                            type: 'annotation',
                            annotationId: Now.ID['ann_case_evidence'],
                            annotationType: AnnotationType.Section_Separator,
                            text: 'Case evidence',
                        },
                    ],
                },
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'source', type: 'table_field' },
                        { field: 'additional_sources', type: 'table_field' },
                    ],
                    rightElements: [{ field: 'concern_category', type: 'table_field' }],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'risk_evidence', type: 'table_field' },
                        { field: 'course_evidence_coverage', type: 'table_field' },
                        { field: 'description', type: 'table_field' },
                        { field: 'concern_received_on', type: 'table_field' },
                        { field: 'concern_acknowledged_on', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        {
                            type: 'annotation',
                            annotationId: Now.ID['ann_case_ai_heading'],
                            annotationType: AnnotationType.Section_Separator,
                            text: 'Summary and suggested support',
                        },
                        {
                            type: 'annotation',
                            annotationId: Now.ID['ann_case_ai_review'],
                            annotationType: AnnotationType.Info_Box_Blue,
                            text: 'Review before use. Latest scan evidence is current. The case description preserves the original intake. A pending summary may still show an earlier draft.',
                        },
                        { field: 'ai_status', type: 'table_field' },
                        { field: 'ai_summary_evidence_on', type: 'table_field' },
                        { field: 'ai_summary', type: 'table_field' },
                        { field: 'ai_recommendations', type: 'table_field' },
                        { field: 'summary_feedback', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        {
                            type: 'annotation',
                            annotationId: Now.ID['ann_case_decision'],
                            annotationType: AnnotationType.Section_Separator,
                            text: 'Review decision',
                        },
                    ],
                },
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'adviser_decision', type: 'table_field' },
                        { field: 'selected_service', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'decided_on', type: 'table_field' },
                        { field: 'suggested_service_selection', type: 'table_field' },
                        { field: 'referral_creation_status', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'adviser_comment', type: 'table_field' },
                        { field: 'dismissal_reason', type: 'table_field' },
                        { field: 'follow_up_note', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        {
                            type: 'annotation',
                            annotationId: Now.ID['ann_case_activity'],
                            annotationType: AnnotationType.Section_Separator,
                            text: 'Case activity',
                        },
                        { field: 'work_notes', type: 'table_field' },
                        { type: 'formatter', formatterRef: Formatter.Activities_Filtered },
                        { type: 'list', listType: '12M', listRef: 'x_2252533_gabay_referral.at_risk_case' },
                    ],
                },
            ],
        },
    ],
})

List({
    table: 'x_2252533_gabay_referral',
    parent: 'x_2252533_gabay_at_risk_case',
    relationship: 'x_2252533_gabay_referral.at_risk_case',
    view: default_view,
    columns: ['number', 'service', 'assigned_to', 'outcome', 'first_contact_on', 'next_check_in_on'],
})
