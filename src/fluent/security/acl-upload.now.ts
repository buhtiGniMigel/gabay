import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'
import { faculty, gabay_admin } from './roles.now'

// Phase 8: uploads. The portal page reads and writes these server-side (GabayUpload checks the user);
// these ACLs cover lists, forms and REST. Faculty see only their own batches and rejected lines.
// GABAY admin sees everything. Staging (Import Set Row) tables are admin-only.

const OWN_BATCH = "answer = String(current.uploaded_by) == gs.getUserID();"
const OWN_BATCH_ERROR = "answer = String(current.batch.uploaded_by) == gs.getUserID();"

const T_BATCH = 'x_2252533_gabay_upload_batch'
Acl({ $id: Now.ID['acl_upb_read_admin'], type: 'record', table: T_BATCH, operation: 'read', roles: [gabay_admin], description: 'GABAY admin reads all upload batches' })
Acl({ $id: Now.ID['acl_upb_read_faculty'], type: 'record', table: T_BATCH, operation: 'read', roles: [faculty], script: OWN_BATCH, description: 'Faculty read their own upload batches' })
Acl({ $id: Now.ID['acl_upb_read_fields'], type: 'record', table: T_BATCH, field: '*', operation: 'read', roles: [gabay_admin, faculty] })
Acl({ $id: Now.ID['acl_upb_create'], type: 'record', table: T_BATCH, operation: 'create', roles: [gabay_admin, faculty], description: 'Faculty and admins upload files' })
Acl({ $id: Now.ID['acl_upb_create_fields'], type: 'record', table: T_BATCH, field: '*', operation: 'create', roles: [gabay_admin, faculty] })
Acl({ $id: Now.ID['acl_upb_write'], type: 'record', table: T_BATCH, operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_upb_write_fields'], type: 'record', table: T_BATCH, field: '*', operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_upb_delete'], type: 'record', table: T_BATCH, operation: 'delete', roles: [gabay_admin] })

const T_ERR = 'x_2252533_gabay_upload_error'
Acl({ $id: Now.ID['acl_upe_read_admin'], type: 'record', table: T_ERR, operation: 'read', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_upe_read_faculty'], type: 'record', table: T_ERR, operation: 'read', roles: [faculty], script: OWN_BATCH_ERROR, description: 'Faculty read rejected lines of their own uploads' })
Acl({ $id: Now.ID['acl_upe_read_fields'], type: 'record', table: T_ERR, field: '*', operation: 'read', roles: [gabay_admin, faculty] })
Acl({ $id: Now.ID['acl_upe_write'], type: 'record', table: T_ERR, operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_upe_create'], type: 'record', table: T_ERR, operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_upe_delete'], type: 'record', table: T_ERR, operation: 'delete', roles: [gabay_admin] })

// Staging tables: admin only
Acl({ $id: Now.ID['acl_imp_roster_read'], type: 'record', table: 'x_2252533_gabay_imp_roster', operation: 'read', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_imp_roster_write'], type: 'record', table: 'x_2252533_gabay_imp_roster', operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_imp_roster_create'], type: 'record', table: 'x_2252533_gabay_imp_roster', operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_imp_roster_delete'], type: 'record', table: 'x_2252533_gabay_imp_roster', operation: 'delete', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_imp_attendance_read'], type: 'record', table: 'x_2252533_gabay_imp_attendance', operation: 'read', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_imp_attendance_write'], type: 'record', table: 'x_2252533_gabay_imp_attendance', operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_imp_attendance_create'], type: 'record', table: 'x_2252533_gabay_imp_attendance', operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_imp_attendance_delete'], type: 'record', table: 'x_2252533_gabay_imp_attendance', operation: 'delete', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_imp_assessment_read'], type: 'record', table: 'x_2252533_gabay_imp_assessment', operation: 'read', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_imp_assessment_write'], type: 'record', table: 'x_2252533_gabay_imp_assessment', operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_imp_assessment_create'], type: 'record', table: 'x_2252533_gabay_imp_assessment', operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_imp_assessment_delete'], type: 'record', table: 'x_2252533_gabay_imp_assessment', operation: 'delete', roles: [gabay_admin] })
