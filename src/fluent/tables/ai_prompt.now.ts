import '@servicenow/sdk/global'
import {
    Table,
    ChoiceColumn,
    IntegerColumn,
    MultiLineTextColumn,
    BooleanColumn,
    Form,
    default_view,
} from '@servicenow/sdk/core'

// Config: versioned prompt templates. GabayAI loads the active one per feature.
export const x_2252533_gabay_ai_prompt = Table({
    name: 'x_2252533_gabay_ai_prompt',
    label: 'Config: AI Prompt',
    audit: true,
    schema: {
        feature: ChoiceColumn({
            label: 'Feature',
            mandatory: true,
            dropdown: 'dropdown_with_none',
            choices: {
                case_summary: { label: 'Case summary + recommendations', sequence: 10 },
                referral_note: { label: 'Referral note draft', sequence: 20 },
                note_extraction: { label: 'Consultation note extraction', sequence: 30 },
                weekly_briefing: { label: 'Weekly caseload briefing', sequence: 40 },
            },
        }),
        version: IntegerColumn({ label: 'Version', min: 1, mandatory: true, default: 1 }),
        system_prompt: MultiLineTextColumn({ label: 'System prompt', maxLength: 8000, mandatory: true }),
        // JSON schema the AI output is validated against. Stored as text, parsed by GabayAI.
        output_schema: MultiLineTextColumn({ label: 'Output schema (JSON)', maxLength: 4000 }),
        active: BooleanColumn({ label: 'Active', default: false }),
    },
    index: [{ name: 'feature_version_unique', unique: true, element: ['feature', 'version'] }],
})

Form({
    table: 'x_2252533_gabay_ai_prompt',
    view: default_view,
    sections: [
        {
            caption: 'AI Prompt',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'feature', type: 'table_field' },
                        { field: 'version', type: 'table_field' },
                    ],
                    rightElements: [{ field: 'active', type: 'table_field' }],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'system_prompt', type: 'table_field' },
                        { field: 'output_schema', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})
