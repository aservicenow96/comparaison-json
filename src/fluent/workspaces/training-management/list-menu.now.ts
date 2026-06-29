import "@servicenow/sdk/global";
import { Role, Applicability, UxListMenuConfig } from "@servicenow/sdk/core";

export const userRole = Role({
    $id: Now.ID["training_user_role"],
    name: "x_1371958_test_jso.training_user",
    containsRoles: ["canvas_user"],
});

export const managerRole = Role({
    $id: Now.ID["training_manager_role"],
    name: "x_1371958_test_jso.training_manager",
    containsRoles: ["canvas_user"],
});

export const adminRole = Role({
    $id: Now.ID["training_admin_role"],
    name: "x_1371958_test_jso.training_admin",
    containsRoles: ["canvas_admin"],
});

export const applicability = Applicability({
    $id: Now.ID["training_applicability"],
    name: "Training Management Users",
    roles: [userRole, managerRole, adminRole],
});

export const listConfig = UxListMenuConfig({
    $id: Now.ID["training_list_config"],
    name: "Training Management List Configuration",
    description: "Navigation for Training Management Workspace",
    categories: [
        {
            $id: Now.ID["cat_training_catalog"],
            title: "Training Catalog",
            order: 10,
            lists: [
                {
                    $id: Now.ID["list_all_courses"],
                    title: "All Courses",
                    order: 10,
                    condition: "status=published^EQ",
                    table: "x_1371958_test_jso_training_course",
                    columns: "name,category,duration,status,trainer",
                    applicabilities: [
                        { $id: Now.ID["list_all_courses_app"], applicability: applicability },
                    ],
                },
                {
                    $id: Now.ID["list_all_sessions"],
                    title: "All Sessions",
                    order: 20,
                    condition: "statusINopen,planned^EQ",
                    table: "x_1371958_test_jso_training_session",
                    columns: "course,start_date,end_date,location,available_seats,status",
                    applicabilities: [
                        { $id: Now.ID["list_all_sessions_app"], applicability: applicability },
                    ],
                },
            ],
        },
        {
            $id: Now.ID["cat_enrollments"],
            title: "Enrollments",
            order: 20,
            lists: [
                {
                    $id: Now.ID["list_all_enrollments"],
                    title: "All Enrollments",
                    order: 10,
                    condition: "",
                    table: "x_1371958_test_jso_enrollment",
                    columns: "user,session,status,request_date,approval_date",
                    applicabilities: [
                        { $id: Now.ID["list_all_enrollments_app"], applicability: applicability },
                    ],
                },
                {
                    $id: Now.ID["list_pending_approvals"],
                    title: "Pending Approvals",
                    order: 20,
                    condition: "status=requested^EQ",
                    table: "x_1371958_test_jso_enrollment",
                    columns: "user,session,status,request_date",
                    applicabilities: [
                        { $id: Now.ID["list_pending_approvals_app"], applicability: applicability },
                    ],
                },
            ],
        },
        {
            $id: Now.ID["cat_feedback"],
            title: "Feedback",
            order: 30,
            lists: [
                {
                    $id: Now.ID["list_all_feedback"],
                    title: "All Feedback",
                    order: 10,
                    condition: "",
                    table: "x_1371958_test_jso_feedback",
                    columns: "enrollment,rating,comment,submitted_date",
                    applicabilities: [
                        { $id: Now.ID["list_all_feedback_app"], applicability: applicability },
                    ],
                },
            ],
        },
    ],
});
