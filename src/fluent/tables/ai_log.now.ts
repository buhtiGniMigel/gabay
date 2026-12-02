import '@servicenow/sdk/global'
import {
    Table,
    StringColumn,
    ReferenceColumn,
    ChoiceColumn,
    IntegerColumn,
    MultiLineTextColumn,
    DateTimeColumn,
    Form,
    default_view,
} from '@servicenow/sdk/core'

const FEATURE_CHOICES = {
    case_summary: { label: 'Case summary + recommendations', sequence: 10 },
    referral_note: { label: 'Referral note draft', sequence: 20 },
    note_extraction: { label: 'Consultation note extraction', sequence: 30 },
    weekly_briefing: { label: 'Weekly caseload briefing', sequence: 40 },
}

// Every AI call, for audit and metrics. Input is stored already pseudonymized.
export const x_2252533_gabay_ai_log = Table({
    name: 'x_2252533_gabay_ai_log',
    label: 'AI Log',
    schema: {
        at_risk_case: ReferenceColumn({
            label: 'At-Risk Case',
            referenceTable: 'x_2252533_gabay_at_risk_case',
        }),
        feature: ChoiceColumn({
            label: 'Feature',
            dropdown: 'dropdown_with_none',
            choices: FEATURE_CHOICES,
        }),
        referral: ReferenceColumn({ label: 'Referral', referenceTable: 'x_2252533_gabay_referral' }),
        feedback_recorded_on: DateTimeColumn({ label: 'Explicit summary feedback recorded on', readOnly: true }),
        prompt_version: IntegerColumn({ label: 'Prompt version', min: 1 }),
        redacted_input: MultiLineTextColumn({ label: 'Redacted input', maxLength: 8000 }),
        output: MultiLineTextColumn({ label: 'Output', maxLength: 8000 }),
        payload_purged_on: DateTimeColumn({ label: 'Content purged on', readOnly: true }),
        model: StringColumn({ label: 'Model', maxLength: 100 }),
        latency_ms: IntegerColumn({ label: 'Latency (ms)', min: 0 }),
        status: ChoiceColumn({
            label: 'Status',
            dropdown: 'dropdown_with_none',
            choices: {
                success: { label: 'Success', sequence: 10 },
                fallback: { label: 'Fallback', sequence: 20 },
                error: { label: 'Error', sequence: 30 },
            },
        }),
        user_action: ChoiceColumn({
            label: 'User action',
            dropdown: 'dropdown_with_none',
            choices: {
                accepted: { label: 'Accepted', sequence: 10 },
                edited: { label: 'Edited', sequence: 20 },
                rejected: { label: 'Rejected', sequence: 30 },
                regenerated: { label: 'Regenerated', sequence: 40 },
                needs_correction: { label: 'Needs correction', sequence: 50 },
            },
        }),
    },
})

Form({
    table: 'x_2252533_gabay_ai_log',
    view: default_view,
    sections: [
        {
            caption: 'AI Log',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'at_risk_case', type: 'table_field' },
                        { field: 'feature', type: 'table_field' },
                        { field: 'prompt_version', type: 'table_field' },
                        { field: 'model', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'status', type: 'table_field' },
                        { field: 'latency_ms', type: 'table_field' },
                        { field: 'user_action', type: 'table_field' },
                        { field: 'feedback_recorded_on', type: 'table_field' },
                        { field: 'referral', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'redacted_input', type: 'table_field' },
                        { field: 'output', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})
