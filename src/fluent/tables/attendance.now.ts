import '@servicenow/sdk/global'
import { Table, ReferenceColumn, DateColumn, ChoiceColumn, Form, default_view } from '@servicenow/sdk/core'

// One class meeting for one enrollment.
export const x_2252533_gabay_attendance = Table({
    name: 'x_2252533_gabay_attendance',
    label: 'Attendance',
    schema: {
        enrollment: ReferenceColumn({
            label: 'Enrollment',
            referenceTable: 'x_2252533_gabay_enrollment',
            mandatory: true,
        }),
        class_date: DateColumn({ label: 'Class date', mandatory: true }),
        status: ChoiceColumn({
            label: 'Status',
            mandatory: true,
            dropdown: 'dropdown_without_none',
            default: 'present',
            choices: {
                present: { label: 'Present', sequence: 10 },
                late: { label: 'Late', sequence: 20 },
                absent: { label: 'Absent', sequence: 30 },
                excused: { label: 'Excused', sequence: 40 },
            },
        }),
    },
    index: [{ name: 'gabay_class_meeting_unique', element: ['enrollment', 'class_date'], unique: true }],
})

Form({
    table: 'x_2252533_gabay_attendance',
    view: default_view,
    sections: [
        {
            caption: 'Attendance',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'enrollment', type: 'table_field' },
                        { field: 'class_date', type: 'table_field' },
                        { field: 'status', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})
