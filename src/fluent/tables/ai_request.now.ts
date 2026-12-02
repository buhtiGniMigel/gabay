import '@servicenow/sdk/global'
import { Acl, DateTimeColumn, StringColumn, Table } from '@servicenow/sdk/core'
import { gabay_admin } from '../security/roles.now'

const table = 'x_2252533_gabay_ai_request'
export const x_2252533_gabay_ai_request = Table({
    name: table,
    label: 'AI Request Reservation',
    schema: {
        model: StringColumn({ label: 'Model', maxLength: 100, mandatory: true }),
        slot: StringColumn({ label: 'Request slot', maxLength: 32, mandatory: true }),
        pause_until: DateTimeColumn({ label: 'Back off until' }),
    },
    index: [{ name: 'gabay_ai_model_slot_unique', element: ['model', 'slot'], unique: true }],
})
Acl({ $id: Now.ID['acl_ai_request_admin_read'], type: 'record', table: table, operation: 'read', roles: [gabay_admin] })
