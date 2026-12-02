import '@servicenow/sdk/global'
import {
    Table,
    ReferenceColumn,
    StringColumn,
    ChoiceColumn,
    MultiLineTextColumn,
    DateTimeColumn,
    BooleanColumn,
    Form,
    List,
    Formatter,
    AnnotationType,
    default_view,
} from '@servicenow/sdk/core'

// Handoff from an adviser to a support service. Extends Task; uses Task's assigned_to and due_date.
export const x_2252533_gabay_referral = Table({
    name: 'x_2252533_gabay_referral',
    label: 'Referral',
    extends: 'task',
    audit: true,
    autoNumber: { prefix: 'GRF', number: 1000, numberOfDigits: 7 },
    schema: {
        at_risk_case: ReferenceColumn({
            label: 'At-Risk Case',
            referenceTable: 'x_2252533_gabay_at_risk_case',
            mandatory: true,
        }),
        service: ReferenceColumn({
            label: 'Support service',
            referenceTable: 'x_2252533_gabay_support_svc',
            mandatory: true,
        }),
        previous_referral: ReferenceColumn({ label: 'Previous referral', referenceTable: 'x_2252533_gabay_referral', readOnly: true }),
        initial_case_key: StringColumn({ label: 'Initial referral case key', maxLength: 32, readOnly: true }),
        ai_draft_log: ReferenceColumn({ label: 'Draft audit entry', referenceTable: 'x_2252533_gabay_ai_log', readOnly: true }),
        ai_queued_on: DateTimeColumn({ label: 'AI work queued on', readOnly: true, default: 'javascript:gs.nowDateTime();' }),
        ai_draft_note: MultiLineTextColumn({ label: 'AI draft note', maxLength: 4000 }),
        final_note: MultiLineTextColumn({ label: 'Final note', maxLength: 4000 }),
        first_contact_on: DateTimeColumn({ label: 'First student contact' }),
        intervention_delivered_on: DateTimeColumn({ label: 'Support delivered on' }),
        intervention_summary: MultiLineTextColumn({ label: 'Support delivered', maxLength: 2000 }),
        next_check_in_on: DateTimeColumn({ label: 'Next check-in' }),
        referral_acknowledged_on: DateTimeColumn({ label: 'Counselor acknowledged on', readOnly: true }),
        share_next_check_in: BooleanColumn({ label: 'Show next check-in to student', default: false }),
        check_in_reminder_claim: StringColumn({ label: 'Check-in reminder claim', maxLength: 60, readOnly: true }),
        check_in_result: StringColumn({ label: 'Last check-in result', maxLength: 12, readOnly: true }),
        resolution_basis: ChoiceColumn({
            label: 'Resolution basis', dropdown: 'dropdown_with_none',
            choices: {
                support_delivered: { label: 'Support delivered', sequence: 10 },
                no_support_needed: { label: 'Closed without delivering support', sequence: 20 },
            },
        }),
        outcome: ChoiceColumn({
            label: 'Outcome',
            dropdown: 'dropdown_with_none',
            choices: {
                resolved: { label: 'Resolved', sequence: 10 },
                ongoing: { label: 'Ongoing', sequence: 20 },
                declined: { label: 'Declined by student', sequence: 30 },
                no_show: { label: 'No show', sequence: 40 },
            },
        }),
        outcome_notes: MultiLineTextColumn({ label: 'Outcome notes', maxLength: 4000 }),
        outcome_correction_reason: MultiLineTextColumn({ label: 'Outcome correction reason (admin)', maxLength: 1000 }),
        // AI feature #3 (referral note drafter) status, like the case's ai_status.
        ai_status: ChoiceColumn({
            label: 'AI status',
            dropdown: 'dropdown_without_none',
            default: 'pending',
            choices: {
                pending: { label: 'Pending', sequence: 10 },
                generated: { label: 'Generated', sequence: 20 },
                fallback: { label: 'Fallback (template)', sequence: 30 },
                error: { label: 'Error', sequence: 40 },
                manual: { label: 'Manual note sent', sequence: 50 },
            },
        }),
        // Set by 'Send to counselor'. Counselors only see referrals that have been sent.
        sent_on: DateTimeColumn({ label: 'Sent to counselor on' }),
    },
    index: [
        { name: 'gabay_previous_referral_unique', element: 'previous_referral', unique: true },
        { name: 'gabay_initial_referral_unique', element: 'initial_case_key', unique: true },
    ],
})

List({
    table: 'x_2252533_gabay_referral', view: default_view,
    columns: ['number', 'service', 'assigned_to', 'first_contact_on', 'next_check_in_on', 'outcome'],
})

Form({
    table: 'x_2252533_gabay_referral',
    view: default_view,
    sections: [
        {
            caption: 'Referral',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'number', type: 'table_field' },
                        { field: 'at_risk_case', type: 'table_field' },
                        { field: 'service', type: 'table_field' },
                        { field: 'previous_referral', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'state', type: 'table_field' },
                        { field: 'assigned_to', type: 'table_field' },
                        { field: 'sent_on', type: 'table_field' },
                        { field: 'due_date', type: 'table_field' },
                        { field: 'ai_status', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'short_description', type: 'table_field' },
                        { field: 'ai_draft_note', type: 'table_field' },
                        { field: 'final_note', type: 'table_field' },
                        { type: 'annotation', annotationId: Now.ID['ann_referral_intervention'],
                            annotationType: AnnotationType.Section_Separator, text: 'Intervention follow-through' },
                    ],
                },
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'referral_acknowledged_on', type: 'table_field' },
                        { field: 'first_contact_on', type: 'table_field' },
                        { field: 'intervention_delivered_on', type: 'table_field' },
                        { field: 'next_check_in_on', type: 'table_field' },
                        { field: 'share_next_check_in', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'outcome', type: 'table_field' },
                        { field: 'resolution_basis', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'intervention_summary', type: 'table_field' },
                        { field: 'outcome_notes', type: 'table_field' },
                        { field: 'outcome_correction_reason', type: 'table_field' },
                        { field: 'work_notes', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { type: 'formatter', formatterRef: Formatter.Activities_Filtered },
                        { type: 'list', listType: '12M', listRef: 'x_2252533_gabay_check_in_event.referral' },
                    ],
                },
            ],
        },
    ],
})

export const x_2252533_gabay_check_in_event = Table({
    name: 'x_2252533_gabay_check_in_event', label: 'Check-in Timeline', display: 'event_type',
    schema: {
        referral: ReferenceColumn({ label: 'Referral', referenceTable: 'x_2252533_gabay_referral', mandatory: true }),
        event_type: ChoiceColumn({ label: 'Action', dropdown: 'dropdown_without_none', mandatory: true, choices: {
            scheduled: { label: 'Scheduled', sequence: 10 }, rescheduled: { label: 'Rescheduled', sequence: 20 },
            completed: { label: 'Completed', sequence: 30 }, missed: { label: 'Missed', sequence: 40 },
            cancelled: { label: 'Cancelled', sequence: 50 },
        } }),
        previous_time: DateTimeColumn({ label: 'Previous check-in time' }),
        scheduled_time: DateTimeColumn({ label: 'Check-in time' }),
        recorded_by: ReferenceColumn({ label: 'Recorded by', referenceTable: 'sys_user' }),
    },
    index: [{ name: 'gabay_check_in_event_referral', element: ['referral', 'sys_created_on'], unique: false }],
})

List({
    table: 'x_2252533_gabay_check_in_event', parent: 'x_2252533_gabay_referral',
    relationship: 'x_2252533_gabay_check_in_event.referral', view: default_view,
    columns: ['sys_created_on', 'event_type', 'previous_time', 'scheduled_time', 'recorded_by'],
})
