import '@servicenow/sdk/global'
import { Flow, wfa, trigger, action } from '@servicenow/sdk/automation'

// Referral follow-up. Starts when the adviser sends a referral. Loop:
//   wait until the referral's Follow-up due (due_date) -> if the referral is still open, fire the
//   reminder event (notification to the counselor) and move due_date forward by
//   x_2252533_gabay.followup_minutes -> repeat until the referral is closed.
// The wait length comes from the property indirectly: a fixed "wait for a duration" in a Fluent flow
// cannot read a property, but it can wait until a date-time stored on the record (relative duration).
Flow(
    {
        $id: Now.ID['flow_referral_followup'],
        name: 'GABAY - Referral follow-up',
        description: 'After a referral is sent, remind the counselor at each follow-up time (x_2252533_gabay.followup_minutes) until the referral is closed.',
    },
    wfa.trigger(
        trigger.record.updated,
        { $id: Now.ID['flow_referral_followup_trigger'] },
        {
            table: 'x_2252533_gabay_referral',
            condition: 'sent_onVALCHANGES^sent_onISNOTEMPTY^active=true',
            trigger_strategy: 'unique_changes',
            run_flow_in: 'background',
        }
    ),
    (params) => {
        wfa.flowLogic.doTheFollowing(
            {
                $id: Now.ID['flow_referral_followup_loop'],
                label: 'Remind until the referral is closed',
                annotation: 'Each pass waits until Follow-up due, then reminds the counselor if the referral is still open',
            },
            () => {
                const before = wfa.action(
                    action.core.lookUpRecord,
                    { $id: Now.ID['flow_referral_followup_read_due'] },
                    {
                        table: 'x_2252533_gabay_referral',
                        // @ts-ignore TS4111: Fluent does not type custom-table trigger fields; dataPill needs plain property access
                        conditions: `sys_id=${wfa.dataPill(params.trigger.current.sys_id, 'string')}`,
                        if_multiple_records_are_found_action: 'use_first_record',
                    }
                )
                wfa.flowLogic.waitForADuration({
                    $id: Now.ID['flow_referral_followup_wait'],
                    durationType: 'relative_duration',
                    duration: Duration({ seconds: 0 }),
                    relativeOperator: 'after',
                    // @ts-ignore TS4111: custom-table record fields are untyped in Fluent
                    relativeDatetime: `${wfa.dataPill(before.Record.due_date, 'glide_date_time')}`,
                    annotation: 'Wait until Follow-up due (set from x_2252533_gabay.followup_minutes)',
                })
                const after = wfa.action(
                    action.core.lookUpRecord,
                    { $id: Now.ID['flow_referral_followup_read_state'] },
                    {
                        table: 'x_2252533_gabay_referral',
                        // @ts-ignore TS4111: Fluent does not type custom-table trigger fields; dataPill needs plain property access
                        conditions: `sys_id=${wfa.dataPill(params.trigger.current.sys_id, 'string')}`,
                        if_multiple_records_are_found_action: 'use_first_record',
                    }
                )
                wfa.flowLogic.if(
                    {
                        $id: Now.ID['flow_referral_followup_if_open'],
                        // @ts-ignore TS4111: custom-table record fields are untyped in Fluent
                        condition: `${wfa.dataPill(after.Record.active, 'boolean')}=true`,
                    },
                    () => {
                        wfa.action(
                            action.core.fireEvent,
                            { $id: Now.ID['flow_referral_followup_remind'] },
                            {
                                // sys_id of the sysevent_register record "x_2252533_gabay.followup.reminder" (Now.ID['event_followup_reminder'],
                                // see src/fluent/generated/keys.ts). Neither the plain event name (run-time error "Event Name is
                                // nil or empty") nor the Record object (publish error "Expected a string") works here.
                                event_name: '8ac2cdc697a9422192c6437f7c6be754',
                                table: 'x_2252533_gabay_referral',
                                record: `${wfa.dataPill(after.Record, 'reference')}`,
                            }
                        )
                        wfa.action(
                            action.core.updateRecord,
                            { $id: Now.ID['flow_referral_followup_next_due'] },
                            {
                                table_name: 'x_2252533_gabay_referral',
                                record: wfa.dataPill(after.Record, 'reference'),
                                values: TemplateValue({
                                    due_date: wfa.inlineScript('return new x_2252533_gabay.GabayLifecycle().nextFollowUp(true);'),
                                }),
                            }
                        )
                    }
                )
                // @ts-ignore TS4111: custom-table record fields are untyped in Fluent
                wfa.flowLogic.until(`${wfa.dataPill(after.Record.active, 'boolean')}=false`)
            }
        )
    }
)
