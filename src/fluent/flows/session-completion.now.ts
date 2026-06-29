import "@servicenow/sdk/global";
import { Flow, wfa, trigger, action } from "@servicenow/sdk/automation";

Flow(
    {
        $id: Now.ID["x_1371958_test_jso_flow_session_completion"],
        name: "Session Completion Scheduled Job",
        description: "Daily scheduled job that marks past sessions as completed"
    },
    wfa.trigger(
        trigger.scheduled.daily,
        { $id: Now.ID["x_1371958_test_jso_trigger_daily_completion"] },
        { time: Time({ hours: 1, minutes: 0, seconds: 0 }, "UTC") }
    ),
    _params => {
        // Look up sessions where status is open or planned AND end_date is in the past
        const expiredSessions = wfa.action(
            action.core.lookUpRecords,
            { $id: Now.ID["x_1371958_test_jso_action_find_expired_sessions"] },
            {
                table: "x_1371958_test_jso_training_session",
                conditions: "statusINopen,planned^end_date<javascript:gs.nowDateTime()",
                max_results: 500
            }
        );

        // ForEach expired session, update status to completed
        wfa.flowLogic.forEach(
            wfa.dataPill(expiredSessions.Records, "array.object"),
            { $id: Now.ID["x_1371958_test_jso_foreach_session"] },
            (session) => {
                wfa.action(
                    action.core.updateRecord,
                    { $id: Now.ID["x_1371958_test_jso_action_complete_session"] },
                    {
                        table_name: "x_1371958_test_jso_training_session",
                        record: wfa.dataPill(session, "reference"),
                        values: TemplateValue({
                            status: "completed"
                        })
                    }
                );
            }
        );
    }
);
