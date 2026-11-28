import '@servicenow/sdk/global'
import {
    Table,
    ReferenceColumn,
    ChoiceColumn,
    MultiLineTextColumn,
    DateTimeColumn,
    Form,
    Formatter,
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
        ai_draft_note: MultiLineTextColumn({ label: 'AI draft note', maxLength: 4000 }),
        final_note: MultiLineTextColumn({ label: 'Final note', maxLength: 4000 }),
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
            },
        }),
        // Set by 'Send to counselor'. Counselors only see referrals that have been sent.
        sent_on: DateTimeColumn({ label: 'Sent to counselor on' }),
    },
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
                    ],
                    rightElements: [
                        { field: 'state', type: 'table_field' },
                        { field: 'assigned_to', type: 'table_field' },
                        { field: 'sent_on', type: 'table_field' },
                        { field: 'due_date', type: 'table_field' },
                        { field: 'ai_status', type: 'table_field' },
                        { field: 'outcome', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'short_description', type: 'table_field' },
                        { field: 'ai_draft_note', type: 'table_field' },
                        { field: 'final_note', type: 'table_field' },
                        { field: 'outcome_notes', type: 'table_field' },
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
