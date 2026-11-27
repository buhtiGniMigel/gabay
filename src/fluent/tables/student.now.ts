import '@servicenow/sdk/global'
import {
    Table,
    StringColumn,
    ReferenceColumn,
    IntegerColumn,
    BooleanColumn,
    Form,
    default_view,
} from '@servicenow/sdk/core'

// One row per student. Source record: other tables point back here.
export const x_2252533_gabay_student = Table({
    name: 'x_2252533_gabay_student',
    label: 'Student',
    display: 'student_id',
    audit: true,
    schema: {
        student_id: StringColumn({ label: 'Student ID', maxLength: 40, mandatory: true }),
        user: ReferenceColumn({ label: 'User', referenceTable: 'sys_user' }),
        program: StringColumn({ label: 'Program', maxLength: 100 }),
        year_level: IntegerColumn({ label: 'Year level', min: 1, max: 6 }),
        section: StringColumn({ label: 'Section', maxLength: 40 }),
        adviser: ReferenceColumn({ label: 'Adviser', referenceTable: 'sys_user' }),
        // Opt-in: AI is only used when the student has consented. Otherwise the rule-based template is used.
        ai_consent: BooleanColumn({ label: 'AI consent', default: false }),
        active: BooleanColumn({ label: 'Active', default: true }),
    },
    index: [{ name: 'student_id_unique', unique: true, element: 'student_id' }],
})

Form({
    table: 'x_2252533_gabay_student',
    view: default_view,
    sections: [
        {
            caption: 'Student',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'student_id', type: 'table_field' },
                        { field: 'user', type: 'table_field' },
                        { field: 'program', type: 'table_field' },
                        { field: 'year_level', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'section', type: 'table_field' },
                        { field: 'adviser', type: 'table_field' },
                        { field: 'ai_consent', type: 'table_field' },
                        { field: 'active', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})
