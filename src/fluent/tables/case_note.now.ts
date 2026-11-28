import '@servicenow/sdk/global'
import {
    Table,
    ReferenceColumn,
    MultiLineTextColumn,
    DateColumn,
    ChoiceColumn,
    Form,
    default_view,
} from '@servicenow/sdk/core'

// Consultation notes on a case. Default visibility is adviser-only.
export const x_2252533_gabay_case_note = Table({
    name: 'x_2252533_gabay_case_note',
    label: 'Case Note',
    schema: {
        at_risk_case: ReferenceColumn({
            label: 'At-Risk Case',
            referenceTable: 'x_2252533_gabay_at_risk_case',
            mandatory: true,
        }),
        author: ReferenceColumn({
            label: 'Author',
            referenceTable: 'sys_user',
            default: 'javascript:gs.getUserID()',
        }),
        note: MultiLineTextColumn({ label: 'Note', maxLength: 4000, mandatory: true }),
        extracted_concerns: MultiLineTextColumn({ label: 'Extracted concerns', maxLength: 2000 }),
        extracted_actions: MultiLineTextColumn({ label: 'Extracted actions', maxLength: 2000 }),
        follow_up_date: DateColumn({ label: 'Follow-up date' }),
        // Phase 7c: set when the note came from a portal form on a student's already-open case.
        source: ChoiceColumn({
            label: 'Portal source',
            dropdown: 'dropdown_with_none',
            readOnly: true,
            choices: {
                faculty: { label: 'Faculty concern', sequence: 10 },
                self: { label: 'Self-referral', sequence: 20 },
            },
        }),
        concern_category: ChoiceColumn({
            label: 'Concern category',
            dropdown: 'dropdown_with_none',
            readOnly: true,
            choices: {
                coursework: { label: 'Coursework', sequence: 10 },
                attendance: { label: 'Attendance', sequence: 20 },
                wellbeing: { label: 'Wellbeing', sequence: 30 },
                finances: { label: 'Finances', sequence: 40 },
                other: { label: 'Other', sequence: 50 },
            },
        }),
        visibility: ChoiceColumn({
            label: 'Visibility',
            dropdown: 'dropdown_without_none',
            default: 'adviser_only',
            choices: {
                adviser_only: { label: 'Adviser only', sequence: 10 },
                shared: { label: 'Shared with counselor', sequence: 20 },
            },
        }),
    },
})

Form({
    table: 'x_2252533_gabay_case_note',
    view: default_view,
    sections: [
        {
            caption: 'Case Note',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'at_risk_case', type: 'table_field' },
                        { field: 'author', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'visibility', type: 'table_field' },
                        { field: 'source', type: 'table_field' },
                        { field: 'follow_up_date', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'note', type: 'table_field' },
                        { field: 'extracted_concerns', type: 'table_field' },
                        { field: 'extracted_actions', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})
