import { Table, StringColumn, HtmlColumn, IntegerColumn, ChoiceColumn, ReferenceColumn } from "@servicenow/sdk/core";

export const x_1371958_test_jso_training_course = Table({
    name: "x_1371958_test_jso_training_course",
    label: "Training Course",
    display: "name",
    audit: true,
    accessible_from: "public",
    actions: ["create", "read", "update", "delete"],
    allow_web_service_access: true,
    schema: {
        name: StringColumn({
            label: "Name",
            maxLength: 200,
            mandatory: true,
        }),
        description: HtmlColumn({
            label: "Description",
        }),
        duration: IntegerColumn({
            label: "Duration (Hours)",
            min: 1,
        }),
        category: ChoiceColumn({
            label: "Category",
            dropdown: "dropdown_with_none",
            choices: {
                technical: { label: "Technical", sequence: 0 },
                soft_skills: { label: "Soft Skills", sequence: 1 },
                compliance: { label: "Compliance", sequence: 2 },
                leadership: { label: "Leadership", sequence: 3 },
                onboarding: { label: "Onboarding", sequence: 4 },
            },
        }),
        status: ChoiceColumn({
            label: "Status",
            dropdown: "dropdown_without_none",
            default: "draft",
            choices: {
                draft: { label: "Draft", sequence: 0 },
                published: { label: "Published", sequence: 1 },
                archived: { label: "Archived", sequence: 2 },
            },
        }),
        max_participants: IntegerColumn({
            label: "Max Participants",
            min: 1,
        }),
        trainer: ReferenceColumn({
            label: "Trainer",
            referenceTable: "sys_user",
        }),
    },
});
