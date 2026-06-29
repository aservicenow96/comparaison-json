import "@servicenow/sdk/global";
import { Form, default_view } from "@servicenow/sdk/core";

export const training_course_form = Form({
  table: "x_1371958_test_jso_training_course",
  view: default_view,
  sections: [
    {
      caption: "General",
      content: [
        {
          layout: "two-column",
          leftElements: [
            { field: "name", type: "table_field" },
            { field: "status", type: "table_field" }
          ],
          rightElements: [
            { field: "category", type: "table_field" },
            { field: "duration", type: "table_field" }
          ]
        },
        {
          layout: "two-column",
          leftElements: [
            { field: "trainer", type: "table_field" }
          ],
          rightElements: [
            { field: "max_participants", type: "table_field" }
          ]
        },
        {
          layout: "one-column",
          elements: [
            { field: "description", type: "table_field" }
          ]
        }
      ]
    }
  ]
});

export const training_session_form = Form({
  table: "x_1371958_test_jso_training_session",
  view: default_view,
  sections: [
    {
      caption: "General",
      content: [
        {
          layout: "two-column",
          leftElements: [
            { field: "course", type: "table_field" },
            { field: "status", type: "table_field" }
          ],
          rightElements: [
            { field: "location", type: "table_field" },
            { field: "available_seats", type: "table_field" }
          ]
        },
        {
          layout: "two-column",
          leftElements: [
            { field: "start_date", type: "table_field" }
          ],
          rightElements: [
            { field: "end_date", type: "table_field" }
          ]
        }
      ]
    }
  ]
});

export const enrollment_form = Form({
  table: "x_1371958_test_jso_enrollment",
  view: default_view,
  sections: [
    {
      caption: "General",
      content: [
        {
          layout: "two-column",
          leftElements: [
            { field: "user", type: "table_field" },
            { field: "status", type: "table_field" }
          ],
          rightElements: [
            { field: "session", type: "table_field" },
            { field: "request_date", type: "table_field" }
          ]
        },
        {
          layout: "one-column",
          elements: [
            { field: "approval_date", type: "table_field" }
          ]
        }
      ]
    }
  ]
});

export const feedback_form = Form({
  table: "x_1371958_test_jso_feedback",
  view: default_view,
  sections: [
    {
      caption: "General",
      content: [
        {
          layout: "two-column",
          leftElements: [
            { field: "enrollment", type: "table_field" },
            { field: "rating", type: "table_field" }
          ],
          rightElements: [
            { field: "submitted_date", type: "table_field" }
          ]
        },
        {
          layout: "one-column",
          elements: [
            { field: "comment", type: "table_field" }
          ]
        }
      ]
    }
  ]
});
