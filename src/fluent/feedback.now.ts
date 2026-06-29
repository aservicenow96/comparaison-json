import { Table, ReferenceColumn, IntegerColumn, StringColumn, DateTimeColumn } from "@servicenow/sdk/core";

export const x_1371958_test_jso_feedback = Table({
    name: "x_1371958_test_jso_feedback",
    label: "Feedback",
    display: "enrollment",
    audit: true,
    accessible_from: "public",
    actions: ["create", "read", "update", "delete"],
    allow_web_service_access: true,
    schema: {
        enrollment: ReferenceColumn({
            label: "Enrollment",
            referenceTable: "x_1371958_test_jso_enrollment",
            mandatory: true,
        }),
        rating: IntegerColumn({
            label: "Rating",
            min: 1,
            max: 5,
            mandatory: true,
        }),
        comment: StringColumn({
            label: "Comment",
            maxLength: 1000,
        }),
        submitted_date: DateTimeColumn({
            label: "Submitted Date",
        }),
    },
});
