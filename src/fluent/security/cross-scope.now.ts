import '@servicenow/sdk/global'
import { CrossScopePrivilege } from '@servicenow/sdk/core'

// Cross-scope access GABAY needs from the global scope. These were first recorded automatically by
// runtime access tracking on dev392788 (each first use showed a blue "Execute operation on API ..."
// banner). Declaring them here ships them with the app, so a fresh instance needs no approvals.
// One record per operation per target.

// gs.hasRole in the list filters, ACL scripts and GabayAjax
CrossScopePrivilege({
    $id: Now.ID['xsp_glide_api_user_roles_and_groups_execute'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'Glide API: user roles and groups',
    targetScope: 'global',
    targetType: 'scriptable',
})

// gs.getProperty for Gemini settings
CrossScopePrivilege({
    $id: Now.ID['xsp_glide_api_properties_execute'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'Glide API: properties',
    targetScope: 'global',
    targetType: 'scriptable',
})

// script evaluation helpers
CrossScopePrivilege({
    $id: Now.ID['xsp_glide_api_scripting_execute'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'Glide API: scripting',
    targetScope: 'global',
    targetType: 'scriptable',
})

// case and referral tokens for the AI payload
CrossScopePrivilege({
    $id: Now.ID['xsp_glidedigest_getsha256hex_execute'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'GlideDigest.getSHA256Hex',
    targetScope: 'global',
    targetType: 'scriptable',
})

// seed and demo reset scripts
CrossScopePrivilege({
    $id: Now.ID['xsp_gliderecord_deletemultiple_execute'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'GlideRecord.deleteMultiple',
    targetScope: 'global',
    targetType: 'scriptable',
})

// seed scripts (users, role grants)
CrossScopePrivilege({
    $id: Now.ID['xsp_gliderecord_insert_execute'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'GlideRecord.insert',
    targetScope: 'global',
    targetType: 'scriptable',
})

// seed scripts (users, role grants)
CrossScopePrivilege({
    $id: Now.ID['xsp_gliderecord_setvalue_execute'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'GlideRecord.setValue',
    targetScope: 'global',
    targetType: 'scriptable',
})

// seed scripts and query-filter lookups
CrossScopePrivilege({
    $id: Now.ID['xsp_gliderecord_setworkflow_execute'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'GlideRecord.setWorkflow',
    targetScope: 'global',
    targetType: 'scriptable',
})

// seed scripts and service counselors
CrossScopePrivilege({
    $id: Now.ID['xsp_gliderecord_update_execute'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'GlideRecord.update',
    targetScope: 'global',
    targetType: 'scriptable',
})

// access tests
CrossScopePrivilege({
    $id: Now.ID['xsp_gliderecordsecure_getvalue_execute'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'GlideRecordSecure.getValue',
    targetScope: 'global',
    targetType: 'scriptable',
})

// reference field access across scopes
CrossScopePrivilege({
    $id: Now.ID['xsp_scopedglideelement_execute'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'ScopedGlideElement',
    targetScope: 'global',
    targetType: 'scriptable',
})

// Gemini call
CrossScopePrivilege({
    $id: Now.ID['xsp_scriptablerestmessageclient_execute_execute'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'ScriptableRESTMessageClient.execute',
    targetScope: 'global',
    targetType: 'scriptable',
})

// Gemini call
CrossScopePrivilege({
    $id: Now.ID['xsp_scriptablerestmessageclient_setendpoint_execute'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'ScriptableRESTMessageClient.setEndpoint',
    targetScope: 'global',
    targetType: 'scriptable',
})

// Gemini call
CrossScopePrivilege({
    $id: Now.ID['xsp_scriptablerestmessageclient_sethttpmethod_execute'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'ScriptableRESTMessageClient.setHttpMethod',
    targetScope: 'global',
    targetType: 'scriptable',
})

// Gemini call
CrossScopePrivilege({
    $id: Now.ID['xsp_scriptablerestmessageclient_sethttptimeout_execute'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'ScriptableRESTMessageClient.setHttpTimeout',
    targetScope: 'global',
    targetType: 'scriptable',
})

// Gemini call
CrossScopePrivilege({
    $id: Now.ID['xsp_scriptablerestmessageclient_setrequestbody_execute'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'ScriptableRESTMessageClient.setRequestBody',
    targetScope: 'global',
    targetType: 'scriptable',
})

// Gemini call
CrossScopePrivilege({
    $id: Now.ID['xsp_scriptablerestmessageclient_setrequestheader_execute'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'ScriptableRESTMessageClient.setRequestHeader',
    targetScope: 'global',
    targetType: 'scriptable',
})

// Gemini response
CrossScopePrivilege({
    $id: Now.ID['xsp_scriptablerestresponse_getbody_execute'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'ScriptableRESTResponse.getBody',
    targetScope: 'global',
    targetType: 'scriptable',
})

// Gemini response
CrossScopePrivilege({
    $id: Now.ID['xsp_scriptablerestresponse_geterrormessage_execute'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'ScriptableRESTResponse.getErrorMessage',
    targetScope: 'global',
    targetType: 'scriptable',
})

// Gemini response
CrossScopePrivilege({
    $id: Now.ID['xsp_scriptablerestresponse_getstatuscode_execute'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'ScriptableRESTResponse.getStatusCode',
    targetScope: 'global',
    targetType: 'scriptable',
})

// Gemini response
CrossScopePrivilege({
    $id: Now.ID['xsp_scriptablerestresponse_haveerror_execute'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'ScriptableRESTResponse.haveError',
    targetScope: 'global',
    targetType: 'scriptable',
})

// platform helper used by scoped scripts
CrossScopePrivilege({
    $id: Now.ID['xsp_resourcesupport_execute'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'ResourceSupport',
    targetScope: 'global',
    targetType: 'sys_script_include',
})

// application lookups
CrossScopePrivilege({
    $id: Now.ID['xsp_sys_app_read'],
    status: 'allowed',
    operation: 'read',
    targetName: 'sys_app',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

// settings checks
CrossScopePrivilege({
    $id: Now.ID['xsp_sys_properties_read'],
    status: 'allowed',
    operation: 'read',
    targetName: 'sys_properties',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

// seed: fake student accounts
CrossScopePrivilege({
    $id: Now.ID['xsp_sys_user_create'],
    status: 'allowed',
    operation: 'create',
    targetName: 'sys_user',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

// names, advisers, counselors
CrossScopePrivilege({
    $id: Now.ID['xsp_sys_user_read'],
    status: 'allowed',
    operation: 'read',
    targetName: 'sys_user',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

// seed: student role grants
CrossScopePrivilege({
    $id: Now.ID['xsp_sys_user_has_role_create'],
    status: 'allowed',
    operation: 'create',
    targetName: 'sys_user_has_role',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

// seed: role grant checks
CrossScopePrivilege({
    $id: Now.ID['xsp_sys_user_has_role_read'],
    status: 'allowed',
    operation: 'read',
    targetName: 'sys_user_has_role',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

// seed: role lookup
CrossScopePrivilege({
    $id: Now.ID['xsp_sys_user_role_read'],
    status: 'allowed',
    operation: 'read',
    targetName: 'sys_user_role',
    targetScope: 'global',
    targetType: 'sys_db_object',
})
