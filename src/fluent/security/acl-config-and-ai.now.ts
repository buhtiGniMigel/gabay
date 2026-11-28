import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'
import { adviser, counselor, gabay_admin } from './roles.now'

// ACLs for configuration tables and the AI Log.
// - Risk Rule and Support Service: advisers and counselors can read (rules are transparent,
//   services are picked on referrals). Only GABAY admin changes them.
// - AI Prompt and AI Log: GABAY admin only. System scripts write AI Log entries.

// ---------- Config: Risk Rule ----------
const T_RULE = 'x_2252533_gabay_risk_rule'
Acl({ $id: Now.ID['acl_rule_read'], type: 'record', table: T_RULE, operation: 'read', roles: [gabay_admin, adviser, counselor] })
Acl({ $id: Now.ID['acl_rule_read_fields'], type: 'record', table: T_RULE, field: '*', operation: 'read', roles: [gabay_admin, adviser, counselor] })
Acl({ $id: Now.ID['acl_rule_write'], type: 'record', table: T_RULE, operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_rule_write_fields'], type: 'record', table: T_RULE, field: '*', operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_rule_create'], type: 'record', table: T_RULE, operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_rule_create_fields'], type: 'record', table: T_RULE, field: '*', operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_rule_delete'], type: 'record', table: T_RULE, operation: 'delete', roles: [gabay_admin] })

// ---------- Config: Support Service ----------
const T_SVC = 'x_2252533_gabay_support_svc'
Acl({ $id: Now.ID['acl_svc_read'], type: 'record', table: T_SVC, operation: 'read', roles: [gabay_admin, adviser, counselor] })
Acl({ $id: Now.ID['acl_svc_read_fields'], type: 'record', table: T_SVC, field: '*', operation: 'read', roles: [gabay_admin, adviser, counselor] })
Acl({ $id: Now.ID['acl_svc_write'], type: 'record', table: T_SVC, operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_svc_write_fields'], type: 'record', table: T_SVC, field: '*', operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_svc_create'], type: 'record', table: T_SVC, operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_svc_create_fields'], type: 'record', table: T_SVC, field: '*', operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_svc_delete'], type: 'record', table: T_SVC, operation: 'delete', roles: [gabay_admin] })

// ---------- Config: AI Prompt ----------
const T_PROMPT = 'x_2252533_gabay_ai_prompt'
Acl({ $id: Now.ID['acl_prompt_read'], type: 'record', table: T_PROMPT, operation: 'read', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_prompt_read_fields'], type: 'record', table: T_PROMPT, field: '*', operation: 'read', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_prompt_write'], type: 'record', table: T_PROMPT, operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_prompt_write_fields'], type: 'record', table: T_PROMPT, field: '*', operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_prompt_create'], type: 'record', table: T_PROMPT, operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_prompt_create_fields'], type: 'record', table: T_PROMPT, field: '*', operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_prompt_delete'], type: 'record', table: T_PROMPT, operation: 'delete', roles: [gabay_admin] })

// ---------- AI Log ----------
const T_LOG = 'x_2252533_gabay_ai_log'
Acl({ $id: Now.ID['acl_log_read'], type: 'record', table: T_LOG, operation: 'read', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_log_read_fields'], type: 'record', table: T_LOG, field: '*', operation: 'read', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_log_write'], type: 'record', table: T_LOG, operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_log_write_fields'], type: 'record', table: T_LOG, field: '*', operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_log_create'], type: 'record', table: T_LOG, operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_log_create_fields'], type: 'record', table: T_LOG, field: '*', operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_log_delete'], type: 'record', table: T_LOG, operation: 'delete', roles: [gabay_admin] })
