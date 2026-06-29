import { Table, ReferenceColumn, ChoiceColumn, DateTimeColumn } from "@servicenow/sdk/core";

export const x_1371958_test_jso_enrollment = Table({
    name: "x_1371958_test_jso_enrollment",
    label: "Enrollment",
    display: "user",
    audit: true,
    accessible_from: "public",
    actions: ["create", "read", "update", "delete"],
    allow_web_service_access: true,
    schema: {
        user: ReferenceColumn({
            label: "User",
            referenceTable: "sys_user",
            mandatory: true,
        }),
        session: ReferenceColumn({
            label: "Session",
            referenceTable: "x_1371958_test_jso_training_session",
            mandatory: true,
        }),
        status: ChoiceColumn({
            label: "Status",
            dropdown: "dropdown_without_none",
            default: "requested",
            choices: {
                requested: { label: "Requested", sequence: 0 },
                approved: { label: "Approved", sequence: 1 },
                rejected: { label: "Rejected", sequence: 2 },
                attended: { label: "Attended", sequence: 3 },
                no_show: { label: "No-show", sequence: 4 },
            },
        }),
        request_date: DateTimeColumn({
            label: "Request Date",
        }),
        approval_date: DateTimeColumn({
            label: "Approval Date",
        }),
    },
});
