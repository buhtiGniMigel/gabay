import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'
import { program_head, gabay_admin } from './roles.now'

// Program Stats (Phase 7a): program heads and GABAY admins can read. Nobody but GABAY admin can
// change rows by hand; the nightly job runs as system and writes them.
// This is the ONLY GABAY table a program head can read: no other ACL lists program_head.
const T_STAT = 'x_2252533_gabay_program_stat'
Acl({ $id: Now.ID['acl_stat_read'], type: 'record', table: T_STAT, operation: 'read', roles: [gabay_admin, program_head], description: 'Program heads and GABAY admins read program-level counts' })
Acl({ $id: Now.ID['acl_stat_read_fields'], type: 'record', table: T_STAT, field: '*', operation: 'read', roles: [gabay_admin, program_head] })
Acl({ $id: Now.ID['acl_stat_write'], type: 'record', table: T_STAT, operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_stat_write_fields'], type: 'record', table: T_STAT, field: '*', operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_stat_create'], type: 'record', table: T_STAT, operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_stat_create_fields'], type: 'record', table: T_STAT, field: '*', operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_stat_delete'], type: 'record', table: T_STAT, operation: 'delete', roles: [gabay_admin] })
