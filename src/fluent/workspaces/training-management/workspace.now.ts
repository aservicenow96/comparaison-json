import "@servicenow/sdk/global";
import { Workspace, Acl } from "@servicenow/sdk/core";
import { listConfig } from "./list-menu.now";

export const workspace = Workspace({
    $id: Now.ID["training_workspace"],
    title: "Training Management",
    path: "training-management",
    tables: [
        "x_1371958_test_jso_training_course",
        "x_1371958_test_jso_training_session",
        "x_1371958_test_jso_enrollment",
        "x_1371958_test_jso_feedback",
    ],
    listConfig: listConfig,
});

Acl({
    $id: Now.ID["training_workspace_acl"],
    localOrExisting: "Existing",
    type: "ux_route",
    operation: "read",
    roles: [
        "x_1371958_test_jso.training_user",
        "x_1371958_test_jso.training_manager",
        "x_1371958_test_jso.training_admin",
    ],
    table: "now",
    field: "training-management.*",
});
