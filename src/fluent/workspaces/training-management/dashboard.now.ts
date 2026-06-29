import "@servicenow/sdk/global";
import { Dashboard } from "@servicenow/sdk/core";
import { workspace } from "./workspace.now";

Dashboard({
    $id: Now.ID["training_dashboard"],
    name: "Training Management Dashboard",
    tabs: [
        {
            $id: Now.ID["training_dashboard_tab_overview"],
            name: "Overview",
            widgets: [
                {
                    $id: Now.ID["widget_open_sessions"],
                    component: "single-score",
                    componentProps: {
                        dataSources: [
                            {
                                label: "Open Sessions",
                                sourceType: "table",
                                tableOrViewName: "x_1371958_test_jso_training_session",
                                filterQuery: "status=open",
                                id: "ds_open_sessions",
                            },
                        ],
                        headerTitle: "Open Sessions",
                        metrics: [
                            {
                                dataSource: "ds_open_sessions",
                                id: "metric_open_sessions",
                                aggregateFunction: "COUNT",
                                axisId: "primary",
                            },
                        ],
                        sortBy: "value",
                    },
                    height: 14,
                    width: 14,
                    position: { x: 0, y: 0 },
                },
                {
                    $id: Now.ID["widget_enrollments_by_status"],
                    component: "vertical-bar",
                    componentProps: {
                        dataSources: [
                            {
                                label: "Enrollments by Status",
                                sourceType: "table",
                                tableOrViewName: "x_1371958_test_jso_enrollment",
                                filterQuery: "",
                                id: "ds_enrollments_status",
                            },
                        ],
                        headerTitle: "Enrollments by Status",
                        metrics: [
                            {
                                dataSource: "ds_enrollments_status",
                                id: "metric_enrollments_status",
                                aggregateFunction: "COUNT",
                                axisId: "primary",
                            },
                        ],
                        groupBy: "status",
                        sortBy: "value",
                    },
                    height: 14,
                    width: 17,
                    position: { x: 14, y: 0 },
                },
                {
                    $id: Now.ID["widget_courses_by_category"],
                    component: "vertical-bar",
                    componentProps: {
                        dataSources: [
                            {
                                label: "Courses by Category",
                                sourceType: "table",
                                tableOrViewName: "x_1371958_test_jso_training_course",
                                filterQuery: "",
                                id: "ds_courses_category",
                            },
                        ],
                        headerTitle: "Courses by Category",
                        metrics: [
                            {
                                dataSource: "ds_courses_category",
                                id: "metric_courses_category",
                                aggregateFunction: "COUNT",
                                axisId: "primary",
                            },
                        ],
                        groupBy: "category",
                        sortBy: "value",
                    },
                    height: 14,
                    width: 17,
                    position: { x: 31, y: 0 },
                },
            ],
        },
    ],
    visibilities: [
        { $id: Now.ID["training_dashboard_vis"], experience: workspace },
    ],
    permissions: [],
});
