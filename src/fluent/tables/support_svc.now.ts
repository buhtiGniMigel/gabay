import '@servicenow/sdk/global'
import {
    Table,
    StringColumn,
    MultiLineTextColumn,
    BooleanColumn,
    ReferenceColumn,
    Form,
    default_view,
} from '@servicenow/sdk/core'

// Config: the real campus services the AI is allowed to recommend.
// Named support_svc because x_2252533_gabay_support_service is over the 30-character table name limit.
export const x_2252533_gabay_support_svc = Table({
    name: 'x_2252533_gabay_support_svc',
    label: 'Config: Support Service',
    display: 'name',
    audit: true,
    schema: {
        name: StringColumn({ label: 'Name', maxLength: 100, mandatory: true }),
        office: StringColumn({ label: 'Office', maxLength: 100 }),
        description: MultiLineTextColumn({ label: 'Description', maxLength: 2000 }),
        eligibility: MultiLineTextColumn({ label: 'Eligibility', maxLength: 1000 }),
        contact: StringColumn({ label: 'Contact', maxLength: 200 }),
        active: BooleanColumn({ label: 'Active', default: true }),
        // Receives referrals for this service.
        counselor: ReferenceColumn({ label: 'Counselor', referenceTable: 'sys_user' }),
    },
})

Form({
    table: 'x_2252533_gabay_support_svc',
    view: default_view,
    sections: [
        {
            caption: 'Support Service',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'name', type: 'table_field' },
                        { field: 'office', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'contact', type: 'table_field' },
                        { field: 'counselor', type: 'table_field' },
                        { field: 'active', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'description', type: 'table_field' },
                        { field: 'eligibility', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})
