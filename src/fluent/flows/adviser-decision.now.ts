import '@servicenow/sdk/global'
import { Flow, wfa, trigger, action } from '@servicenow/sdk/automation'

// Adviser decision -> referral. When the adviser confirms a case with a selected service, create the
// referral for that service's counselor. The "GABAY - Validate adviser decision" business rule has
// already checked the decision and set the case state; the referral's AI note is drafted by
// "GABAY - AI referral note on create". Dismissed / needs-info need no flow steps.
Flow(
    {
        $id: Now.ID['flow_adviser_decision'],
        name: 'GABAY - Adviser decision: create referral',
        description: 'When an adviser confirms an At-Risk Case, create one Referral for the selected support service and assign it to the service counselor.',
    },
    wfa.trigger(
        trigger.record.updated,
        { $id: Now.ID['flow_adviser_decision_trigger'] },
        {
            table: 'x_2252533_gabay_at_risk_case',
            condition: 'adviser_decision=confirmed^selected_serviceISNOTEMPTY',
            trigger_strategy: 'unique_changes',
            run_flow_in: 'background',
        }
    ),
    (params) => {
        // Guard: one referral per confirmed case, even if the case is saved again later.
        // Look Up Records (plural) returns Count 0 when nothing matches; the singular Look Up Record
        // fails the whole flow on "no record found", which is the normal first-time case here.
        const existing = wfa.action(
            action.core.lookUpRecords,
            { $id: Now.ID['flow_adviser_decision_find_referral'] },
            {
                table: 'x_2252533_gabay_referral',
                // @ts-ignore TS4111: Fluent does not type custom-table trigger fields; dataPill needs plain property access
                conditions: `at_risk_case=${wfa.dataPill(params.trigger.current.sys_id, 'string')}`,
                max_results: 1,
            }
        )
        wfa.flowLogic.if(
            {
                $id: Now.ID['flow_adviser_decision_if_none'],
                condition: `${wfa.dataPill(existing.Count, 'integer')}=0`,
            },
            () => {
                const svc = wfa.action(
                    action.core.lookUpRecord,
                    { $id: Now.ID['flow_adviser_decision_get_service'] },
                    {
                        table: 'x_2252533_gabay_support_svc',
                        // @ts-ignore TS4111: Fluent does not type custom-table trigger fields; dataPill needs plain property access
                        conditions: `sys_id=${wfa.dataPill(params.trigger.current.selected_service, 'string')}`,
                        if_multiple_records_are_found_action: 'use_first_record',
                    }
                )
                wfa.action(
                    action.core.createRecord,
                    { $id: Now.ID['flow_adviser_decision_create_referral'] },
                    {
                        table_name: 'x_2252533_gabay_referral',
                        values: TemplateValue({
                            // @ts-ignore TS4111: Fluent does not type custom-table trigger fields; dataPill needs plain property access
                            at_risk_case: wfa.dataPill(params.trigger.current.sys_id, 'reference'),
                            service: wfa.dataPill(svc.Record.sys_id, 'reference'),
                            assigned_to: wfa.dataPill(svc.Record.counselor, 'reference'),
                            short_description: 'Referral from an At-Risk Case (GABAY)',
                        }),
                    }
                )
            }
        )
    }
)
