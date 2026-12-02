import '@servicenow/sdk/global'
import {
    Table,
    StringColumn,
    ReferenceColumn,
    ChoiceColumn,
    DecimalColumn,
    DateColumn,
    DateTimeColumn,
    BooleanColumn,
    Form,
    default_view,
} from '@servicenow/sdk/core'

// A quiz, exam, project or activity for one enrollment.
export const x_2252533_gabay_assessment = Table({
    name: 'x_2252533_gabay_assessment',
    label: 'Assessment',
    display: 'title',
    schema: {
        enrollment: ReferenceColumn({
            label: 'Enrollment',
            referenceTable: 'x_2252533_gabay_enrollment',
            mandatory: true,
        }),
        assessment_type: ChoiceColumn({
            label: 'Type',
            dropdown: 'dropdown_with_none',
            choices: {
                quiz: { label: 'Quiz', sequence: 10 },
                exam: { label: 'Exam', sequence: 20 },
                project: { label: 'Project', sequence: 30 },
                activity: { label: 'Activity', sequence: 40 },
            },
        }),
        title: StringColumn({ label: 'Title', maxLength: 100, mandatory: true }),
        source_id: StringColumn({ label: 'Assessment ID', maxLength: 64 }),
        score: DecimalColumn({ label: 'Score' }),
        max_score: DecimalColumn({ label: 'Max score' }),
        due_date: DateColumn({ label: 'Due date' }),
        submitted: BooleanColumn({ label: 'Submitted', default: false }),
        submitted_on: DateTimeColumn({ label: 'Submitted on' }),
    },
    index: [{ name: 'gabay_assessment_source_unique', element: ['enrollment', 'source_id'], unique: true }],
})

Form({
    table: 'x_2252533_gabay_assessment',
    view: default_view,
    sections: [
        {
            caption: 'Assessment',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'enrollment', type: 'table_field' },
                        { field: 'assessment_type', type: 'table_field' },
                        { field: 'title', type: 'table_field' },
                        { field: 'source_id', type: 'table_field' },
                        { field: 'due_date', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'score', type: 'table_field' },
                        { field: 'max_score', type: 'table_field' },
                        { field: 'submitted', type: 'table_field' },
                        { field: 'submitted_on', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})
