import '@servicenow/sdk/global'
import {
    Table,
    StringColumn,
    ChoiceColumn,
    IntegerColumn,
    BooleanColumn,
    Form,
    default_view,
} from '@servicenow/sdk/core'

// Config: weighted thresholds admins can edit without code.
export const x_2252533_gabay_risk_rule = Table({
    name: 'x_2252533_gabay_risk_rule',
    label: 'Config: Risk Rule',
    display: 'name',
    audit: true,
    schema: {
        name: StringColumn({ label: 'Name', maxLength: 100, mandatory: true }),
        indicator: ChoiceColumn({
            label: 'Indicator',
            mandatory: true,
            dropdown: 'dropdown_with_none',
            choices: {
                attendance_rate: { label: 'Attendance rate (%)', sequence: 10 },
                avg_score_pct: { label: 'Average score (%)', sequence: 20 },
                missed_submissions: { label: 'Missed submissions', sequence: 30 },
                trend: { label: 'Trend', sequence: 40 },
            },
        }),
        operator: ChoiceColumn({
            label: 'Operator',
            mandatory: true,
            dropdown: 'dropdown_with_none',
            choices: {
                lt: { label: 'less than', sequence: 10 },
                lte: { label: 'less than or equal', sequence: 20 },
                gt: { label: 'greater than', sequence: 30 },
                gte: { label: 'greater than or equal', sequence: 40 },
                eq: { label: 'equals', sequence: 50 },
            },
        }),
        // Text so one field holds numbers ("80") and trend values ("declining").
        threshold: StringColumn({
            label: 'Threshold',
            maxLength: 40,
            mandatory: true,
            hint: 'A number for numeric indicators (e.g. 80), or improving / stable / declining for Trend',
        }),
        weight: IntegerColumn({ label: 'Weight', min: 0, max: 100, mandatory: true }),
        active: BooleanColumn({ label: 'Active', default: true }),
    },
})

Form({
    table: 'x_2252533_gabay_risk_rule',
    view: default_view,
    sections: [
        {
            caption: 'Risk Rule',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'name', type: 'table_field' },
                        { field: 'indicator', type: 'table_field' },
                        { field: 'operator', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'threshold', type: 'table_field' },
                        { field: 'weight', type: 'table_field' },
                        { field: 'active', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})
