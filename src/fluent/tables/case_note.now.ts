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
