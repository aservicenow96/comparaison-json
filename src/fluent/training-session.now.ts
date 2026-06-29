import { Table, ReferenceColumn, DateTimeColumn, StringColumn, IntegerColumn, ChoiceColumn } from "@servicenow/sdk/core";

export const x_1371958_test_jso_training_session = Table({
    name: "x_1371958_test_jso_training_session",
    label: "Training Session",
    display: "course",
    audit: true,
    accessible_from: "public",
    actions: ["create", "read", "update", "delete"],
    allow_web_service_access: true,
    schema: {
        course: ReferenceColumn({
            label: "Course",
            referenceTable: "x_1371958_test_jso_training_course",
            mandatory: true,
        }),
        start_date: DateTimeColumn({
            label: "Start Date",
            mandatory: true,
        }),
        end_date: DateTimeColumn({
            label: "End Date",
            mandatory: true,
        }),
        location: StringColumn({
            label: "Location",
            maxLength: 200,
        }),
        available_seats: IntegerColumn({
            label: "Available Seats",
            min: 0,
        }),
        status: ChoiceColumn({
            label: "Status",
            dropdown: "dropdown_without_none",
            default: "planned",
            choices: {
                planned: { label: "Planned", sequence: 0 },
                open: { label: "Open", sequence: 1 },
                full: { label: "Full", sequence: 2 },
                completed: { label: "Completed", sequence: 3 },
                cancelled: { label: "Cancelled", sequence: 4 },
            },
        }),
    },
});
