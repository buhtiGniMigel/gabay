import '@servicenow/sdk/global'
import { Table, StringColumn, ReferenceColumn, Form, default_view } from '@servicenow/sdk/core'

// A student taking one course in one term.
export const x_2252533_gabay_enrollment = Table({
    name: 'x_2252533_gabay_enrollment',
    label: 'Enrollment',
    display: 'course_code',
    schema: {
        student: ReferenceColumn({
            label: 'Student',
            referenceTable: 'x_2252533_gabay_student',
            mandatory: true,
        }),
        course_code: StringColumn({ label: 'Course code', maxLength: 40, mandatory: true }),
        term: StringColumn({ label: 'Term', maxLength: 40, mandatory: true }),
        section: StringColumn({ label: 'Section', maxLength: 40 }),
        instructor: ReferenceColumn({ label: 'Instructor', referenceTable: 'sys_user' }),
    },
    index: [{ name: 'gabay_enrollment_identity_unique', element: ['student', 'term', 'course_code', 'section'], unique: true }],
})

Form({
    table: 'x_2252533_gabay_enrollment',
    view: default_view,
    sections: [
        {
            caption: 'Enrollment',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'student', type: 'table_field' },
                        { field: 'course_code', type: 'table_field' },
                        { field: 'term', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'section', type: 'table_field' },
                        { field: 'instructor', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})
