import "@servicenow/sdk/global";
import { Acl } from "@servicenow/sdk/core";
import { userRole, managerRole, adminRole } from "../workspaces/training-management/list-menu.now.js";

// ==========================================
// Training Course Table ACLs
// ==========================================

Acl({
    $id: Now.ID["acl_training_course_read"],
    type: "record",
    table: "x_1371958_test_jso_training_course",
    operation: "read",
    roles: [userRole, managerRole, adminRole],
    active: true,
    adminOverrides: true,
});

Acl({
    $id: Now.ID["acl_training_course_create"],
    type: "record",
    table: "x_1371958_test_jso_training_course",
    operation: "create",
    roles: [adminRole],
    active: true,
    adminOverrides: true,
});

Acl({
    $id: Now.ID["acl_training_course_write"],
    type: "record",
    table: "x_1371958_test_jso_training_course",
    operation: "write",
    roles: [adminRole],
    active: true,
    adminOverrides: true,
});

Acl({
    $id: Now.ID["acl_training_course_delete"],
    type: "record",
    table: "x_1371958_test_jso_training_course",
    operation: "delete",
    roles: [adminRole],
    active: true,
    adminOverrides: true,
});

// ==========================================
// Training Session Table ACLs
// ==========================================

Acl({
    $id: Now.ID["acl_training_session_read"],
    type: "record",
    table: "x_1371958_test_jso_training_session",
    operation: "read",
    roles: [userRole, managerRole, adminRole],
    active: true,
    adminOverrides: true,
});

Acl({
    $id: Now.ID["acl_training_session_create"],
    type: "record",
    table: "x_1371958_test_jso_training_session",
    operation: "create",
    roles: [adminRole],
    active: true,
    adminOverrides: true,
});

Acl({
    $id: Now.ID["acl_training_session_write"],
    type: "record",
    table: "x_1371958_test_jso_training_session",
    operation: "write",
    roles: [adminRole],
    active: true,
    adminOverrides: true,
});

Acl({
    $id: Now.ID["acl_training_session_delete"],
    type: "record",
    table: "x_1371958_test_jso_training_session",
    operation: "delete",
    roles: [adminRole],
    active: true,
    adminOverrides: true,
});

// ==========================================
// Enrollment Table ACLs
// ==========================================

Acl({
    $id: Now.ID["acl_enrollment_create"],
    type: "record",
    table: "x_1371958_test_jso_enrollment",
    operation: "create",
    roles: [userRole, managerRole, adminRole],
    active: true,
    adminOverrides: true,
});

Acl({
    $id: Now.ID["acl_enrollment_read"],
    type: "record",
    table: "x_1371958_test_jso_enrollment",
    operation: "read",
    roles: [userRole, managerRole, adminRole],
    script: `var answer = gs.hasRole('x_1371958_test_jso.training_manager') || gs.hasRole('x_1371958_test_jso.training_admin') || (current.user == gs.getUserID());`,
    active: true,
    adminOverrides: true,
});

Acl({
    $id: Now.ID["acl_enrollment_write"],
    type: "record",
    table: "x_1371958_test_jso_enrollment",
    operation: "write",
    roles: [managerRole, adminRole],
    active: true,
    adminOverrides: true,
});

Acl({
    $id: Now.ID["acl_enrollment_delete"],
    type: "record",
    table: "x_1371958_test_jso_enrollment",
    operation: "delete",
    roles: [adminRole],
    active: true,
    adminOverrides: true,
});

// ==========================================
// Feedback Table ACLs
// ==========================================

Acl({
    $id: Now.ID["acl_feedback_create"],
    type: "record",
    table: "x_1371958_test_jso_feedback",
    operation: "create",
    roles: [userRole, managerRole, adminRole],
    active: true,
    adminOverrides: true,
});

Acl({
    $id: Now.ID["acl_feedback_read"],
    type: "record",
    table: "x_1371958_test_jso_feedback",
    operation: "read",
    roles: [userRole, managerRole, adminRole],
    active: true,
    adminOverrides: true,
});

Acl({
    $id: Now.ID["acl_feedback_write"],
    type: "record",
    table: "x_1371958_test_jso_feedback",
    operation: "write",
    roles: [userRole, adminRole],
    script: `var answer = (current.enrollment.user == gs.getUserID());`,
    active: true,
    adminOverrides: true,
});

Acl({
    $id: Now.ID["acl_feedback_delete"],
    type: "record",
    table: "x_1371958_test_jso_feedback",
    operation: "delete",
    roles: [adminRole],
    active: true,
    adminOverrides: true,
});
