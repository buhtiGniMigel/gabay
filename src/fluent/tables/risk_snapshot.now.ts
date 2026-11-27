import '@servicenow/sdk/global'
import {
    Table,
    StringColumn,
    ReferenceColumn,
    DateTimeColumn,
    DecimalColumn,
    IntegerColumn,
    ChoiceColumn,
    MultiLineTextColumn,
    Form,
    default_view,
} from '@servicenow/sdk/core'

// Nightly computed indicators for one student. Rows are kept as history so trends can be shown.
export const x_2252533_gabay_risk_snapshot = Table({
    name: 'x_2252533_gabay_risk_snapshot',
    label: 'Risk Snapshot',
    schema: {
        student: ReferenceColumn({
            label: 'Student',
            referenceTable: 'x_2252533_gabay_student',
            mandatory: true,
        }),
        term: StringColumn({ label: 'Term', maxLength: 40 }),
        computed_on: DateTimeColumn({ label: 'Computed on' }),
        attendance_rate: DecimalColumn({ label: 'Attendance rate (%)' }),
        avg_score_pct: DecimalColumn({ label: 'Average score (%)' }),
        missed_submissions: IntegerColumn({ label: 'Missed submissions', min: 0 }),
        trend: ChoiceColumn({
            label: 'Trend',
            dropdown: 'dropdown_with_none',
            choices: {
                improving: { label: 'Improving', sequence: 10 },
                stable: { label: 'Stable', sequence: 20 },
                declining: { label: 'Declining', sequence: 30 },
            },
        }),
        risk_score: IntegerColumn({ label: 'Risk score', min: 0, max: 100 }),
        risk_level: ChoiceColumn({
            label: 'Risk level',
            dropdown: 'dropdown_with_none',
            choices: {
                low: { label: 'Low', sequence: 10 },
                medium: { label: 'Medium', sequence: 20 },
                high: { label: 'High', sequence: 30 },
            },
        }),
        // Plain text on purpose: a frozen record of which rules fired, even if rules are edited later.
        triggered_rules: MultiLineTextColumn({ label: 'Triggered rules', maxLength: 4000 }),
    },
})

Form({
    table: 'x_2252533_gabay_risk_snapshot',
    view: default_view,
    sections: [
        {
            caption: 'Risk Snapshot',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'student', type: 'table_field' },
                        { field: 'term', type: 'table_field' },
                        { field: 'computed_on', type: 'table_field' },
                        { field: 'risk_score', type: 'table_field' },
                        { field: 'risk_level', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'attendance_rate', type: 'table_field' },
                        { field: 'avg_score_pct', type: 'table_field' },
                        { field: 'missed_submissions', type: 'table_field' },
                        { field: 'trend', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [{ field: 'triggered_rules', type: 'table_field' }],
                },
            ],
        },
    ],
})
