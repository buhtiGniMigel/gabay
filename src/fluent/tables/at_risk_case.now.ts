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
            },
        }),
        // Copied from the latest snapshot by the risk scan, so lists can sort on it (Priority, then score).
        risk_score: IntegerColumn({ label: 'Risk score', min: 0, max: 100, readOnly: true }),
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
        // Sent to the AI referral-note drafter after names and IDs are removed.
        adviser_comment: MultiLineTextColumn({ label: 'Adviser comment for the referral', maxLength: 1000 }),
    },
})

// Phase 7d: classic form, read top to bottom in the order an adviser works a case:
// who and how urgent -> what the AI drafted (with its review label) -> the decision -> the evidence -> notes.
// One section on purpose: with tabbed forms turned on, a second section would hide the AI draft in a tab.
Form({
    table: 'x_2252533_gabay_at_risk_case',
    view: default_view,
    sections: [
        {
            caption: 'Case',
            content: [
                // 1. Who and how urgent
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'number', type: 'table_field' },
                        { field: 'student', type: 'table_field' },
                        { field: 'source', type: 'table_field' },
                        { field: 'additional_sources', type: 'table_field' },
                        { field: 'concern_category', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'state', type: 'table_field' },
                        { field: 'assigned_to', type: 'table_field' },
                        { field: 'priority', type: 'table_field' },
                        { field: 'risk_level', type: 'table_field' },
                        { field: 'risk_score', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [{ field: 'short_description', type: 'table_field' }],
                },
                // 2. AI draft, near the top, with the review label right above it
                {
                    layout: 'one-column',
                    elements: [
                        {
                            type: 'annotation',
                            annotationId: Now.ID['ann_case_ai_review'],
                            annotationType: AnnotationType.Info_Box_Blue,
                            isPlainText: true,
                            text: 'AI-generated: review before use. The summary and recommendations below were drafted from this student\'s attendance and score indicators only, with no names or IDs. Check them against the evidence further down before you decide.',
                        },
                        { field: 'ai_status', type: 'table_field' },
                        { field: 'ai_summary', type: 'table_field' },
                        { field: 'ai_recommendations', type: 'table_field' },
                    ],
                },
                // 3. The adviser's decision
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'adviser_decision', type: 'table_field' },
                        { field: 'selected_service', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'decided_on', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'adviser_comment', type: 'table_field' },
                        { field: 'dismissal_reason', type: 'table_field' },
                    ],
                },
                // 4. Evidence and notes
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'description', type: 'table_field' },
                        { field: 'latest_snapshot', type: 'table_field' },
                        { field: 'work_notes', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [{ type: 'formatter', formatterRef: Formatter.Activities_Filtered }],
                },
            ],
        },
    ],
})
