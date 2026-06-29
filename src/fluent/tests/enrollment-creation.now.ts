import "@servicenow/sdk/global";
import { Test } from "@servicenow/sdk/core";

Test(
  {
    $id: Now.ID["enrollment_creation_test"],
    name: "Enrollment Creation Test",
    description: "Validates that a user can create an enrollment record for a training session",
    active: true,
    failOnServerError: true
  },
  (atf) => {
    // Step 1: Create test user
    const testUser = atf.server.createUser({
      $id: Now.ID["enroll_create_user"],
      firstName: "Enroll",
      lastName: "Tester",
      fieldValues: {
        user_name: "enroll_test_user",
        email: "enroll_tester@example.com",
        active: true
      },
      groups: [],
      roles: [],
      impersonate: true
    });

    // Step 2: Insert a training course record
    const course = atf.server.recordInsert({
      $id: Now.ID["enroll_insert_course"],
      table: "x_1371958_test_jso_training_course",
      fieldValues: {
        name: "Test Course",
        status: "published",
        duration: 8,
        category: "technical",
        max_participants: 20
      },
      assert: "record_successfully_inserted",
      enforceSecurity: false
    });

    // Step 3: Insert a training session record
    const session = atf.server.recordInsert({
      $id: Now.ID["enroll_insert_session"],
      table: "x_1371958_test_jso_training_session",
      fieldValues: {
        course: course.record_id,
        start_date: "2025-06-01 09:00:00",
        end_date: "2025-06-01 17:00:00",
        location: "Room A",
        available_seats: 10,
        status: "open"
      },
      assert: "record_successfully_inserted",
      enforceSecurity: false
    });

    // Step 4: Insert an enrollment record
    const enrollment = atf.server.recordInsert({
      $id: Now.ID["enroll_insert_enrollment"],
      table: "x_1371958_test_jso_enrollment",
      fieldValues: {
        user: testUser.user,
        session: session.record_id,
        status: "requested",
        request_date: "2025-05-15 10:00:00"
      },
      assert: "record_successfully_inserted",
      enforceSecurity: false
    });

    // Step 5: Validate enrollment record has status = "requested"
    atf.server.recordValidation({
      $id: Now.ID["enroll_validate_status"],
      table: "x_1371958_test_jso_enrollment",
      recordId: enrollment.record_id,
      fieldValues: "status=requested",
      assert: "record_validated",
      enforceSecurity: false
    });
  }
);
