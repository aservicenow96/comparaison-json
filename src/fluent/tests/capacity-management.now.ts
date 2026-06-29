import "@servicenow/sdk/global";
import { Test } from "@servicenow/sdk/core";

Test(
  {
    $id: Now.ID["capacity_management_test"],
    name: "Capacity Management Test",
    description: "Validates that enrollment is rejected when a training session has no available seats",
    active: true,
    failOnServerError: true
  },
  (atf) => {
    // Step 1: Create test user
    const testUser = atf.server.createUser({
      $id: Now.ID["capacity_create_user"],
      firstName: "Capacity",
      lastName: "Tester",
      fieldValues: {
        user_name: "capacity_test_user",
        email: "capacity_tester@example.com",
        active: true
      },
      groups: [],
      roles: [],
      impersonate: true
    });

    // Step 2: Insert a training course
    const course = atf.server.recordInsert({
      $id: Now.ID["capacity_insert_course"],
      table: "x_1371958_test_jso_training_course",
      fieldValues: {
        name: "Capacity Test Course",
        status: "published",
        duration: 4,
        category: "compliance",
        max_participants: 2
      },
      assert: "record_successfully_inserted",
      enforceSecurity: false
    });

    // Step 3: Insert a training session with available_seats: 0 and status: "full"
    const session = atf.server.recordInsert({
      $id: Now.ID["capacity_insert_session"],
      table: "x_1371958_test_jso_training_session",
      fieldValues: {
        course: course.record_id,
        start_date: "2025-07-01 09:00:00",
        end_date: "2025-07-01 13:00:00",
        location: "Room B",
        available_seats: 0,
        status: "full"
      },
      assert: "record_successfully_inserted",
      enforceSecurity: false
    });

    // Step 4: Try to insert an enrollment - should fail because session is full
    atf.server.recordInsert({
      $id: Now.ID["capacity_insert_enrollment_fail"],
      table: "x_1371958_test_jso_enrollment",
      fieldValues: {
        user: testUser.user,
        session: session.record_id,
        status: "requested",
        request_date: "2025-06-20 10:00:00"
      },
      assert: "record_not_inserted",
      enforceSecurity: false
    });
  }
);
