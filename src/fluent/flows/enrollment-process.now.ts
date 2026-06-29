import "@servicenow/sdk/global";
import { Flow, wfa, trigger, action } from "@servicenow/sdk/automation";

Flow(
    {
        $id: Now.ID["x_1371958_test_jso_flow_enrollment_process"],
        name: "Enrollment Process",
        description: "Handles enrollment approval workflow: checks seat availability, requests manager approval, and updates enrollment status"
    },
    wfa.trigger(
        trigger.record.created,
        { $id: Now.ID["x_1371958_test_jso_trigger_enrollment_created"] },
        {
            table: "x_1371958_test_jso_enrollment",
            condition: "",
            run_flow_in: "background",
            run_on_extended: "false",
            run_when_user_list: [],
            run_when_setting: "both",
            run_when_user_setting: "any"
        }
    ),
    _params => {
        // Look up the session to check available seats
        const sessionLookup = wfa.action(
            action.core.lookUpRecord,
            { $id: Now.ID["x_1371958_test_jso_action_lookup_session"] },
            {
                table: "x_1371958_test_jso_training_session",
                conditions: `sys_id=${wfa.dataPill(_params.trigger.current.session, "reference")}`
            }
        );

        // Check if seats are available
        wfa.flowLogic.if(
            {
                $id: Now.ID["x_1371958_test_jso_if_seats_available"],
                condition: `${wfa.dataPill(sessionLookup.status, "string")}=0`
            },
            () => {
                // Look up the user's manager
                const managerLookup = wfa.action(
                    action.core.lookUpRecord,
                    { $id: Now.ID["x_1371958_test_jso_action_lookup_manager"] },
                    {
                        table: "sys_user",
                        conditions: `sys_id=${wfa.dataPill(_params.trigger.current.user, "reference")}`
                    }
                );

                // Ask for approval from the manager
                const approval = wfa.action(
                    action.core.askForApproval,
                    { $id: Now.ID["x_1371958_test_jso_action_ask_approval"] },
                    {
                        record: wfa.dataPill(_params.trigger.current, "reference"),
                        table: "x_1371958_test_jso_enrollment",
                        approval_reason: "Enrollment requires manager approval",
                        approval_field: "approval",
                        journal_field: "approval_history",
                        approval_conditions: wfa.approvalRules({
                            conditionType: "OR",
                            ruleSets: [{
                                action: "Approves",
                                conditionType: "AND",
                                rules: [[{
                                    ruleType: "Any",
                                    users: [wfa.dataPill(managerLookup.Record, "string")],
                                    groups: [],
                                    manual: false
                                }]]
                            }]
                        }),
                        due_date: ""
                    }
                );

                // If approved
                wfa.flowLogic.if(
                    {
                        $id: Now.ID["x_1371958_test_jso_if_approved"],
                        condition: `${wfa.dataPill(approval.approval_state, "string")}=approved`
                    },
                    () => {
                        wfa.action(
                            action.core.updateRecord,
                            { $id: Now.ID["x_1371958_test_jso_action_approve_enrollment"] },
                            {
                                table_name: "x_1371958_test_jso_enrollment",
                                record: wfa.dataPill(_params.trigger.current, "reference"),
                                values: TemplateValue({
                                    status: "approved",
                                    approval_date: "javascript:gs.nowDateTime()"
                                })
                            }
                        );
                    }
                );

                // If rejected
                wfa.flowLogic.else(
                    { $id: Now.ID["x_1371958_test_jso_else_rejected"] },
                    () => {
                        wfa.action(
                            action.core.updateRecord,
                            { $id: Now.ID["x_1371958_test_jso_action_reject_enrollment"] },
                            {
                                table_name: "x_1371958_test_jso_enrollment",
                                record: wfa.dataPill(_params.trigger.current, "reference"),
                                values: TemplateValue({
                                    status: "rejected",
                                    approval_date: "javascript:gs.nowDateTime()"
                                })
                            }
                        );
                    }
                );
            }
        );

        // No seats available
        wfa.flowLogic.else(
            { $id: Now.ID["x_1371958_test_jso_else_no_seats"] },
            () => {
                wfa.action(
                    action.core.updateRecord,
                    { $id: Now.ID["x_1371958_test_jso_action_reject_no_seats"] },
                    {
                        table_name: "x_1371958_test_jso_enrollment",
                        record: wfa.dataPill(_params.trigger.current, "reference"),
                        values: TemplateValue({
                            status: "rejected"
                        })
                    }
                );
            }
        );
    }
);
