import "@servicenow/sdk/global";
import { Test } from "@servicenow/sdk/core";

Test(
  {
    $id: Now.ID["enrollment_security_test"],
    name: "Enrollment Security Test",
    description: "Validates that users cannot see other users' enrollment records due to ACL restrictions",
    active: true,
    failOnServerError: true
  },
  (atf) => {
    // Step 1: Create user A
    const userA = atf.server.createUser({
      $id: Now.ID["security_create_user_a"],
      firstName: "UserA",
      lastName: "Tester",
      fieldValues: {
        user_name: "security_user_a",
        email: "user_a_tester@example.com",
        active: true
      },
      groups: [],
      roles: [],
      impersonate: true
    });

    // Step 2: Insert a course (setup data)
    const course = atf.server.recordInsert({
      $id: Now.ID["security_insert_course"],
      table: "x_1371958_test_jso_training_course",
      fieldValues: {
        name: "Security Test Course",
        status: "published",
        duration: 6,
        category: "technical",
        max_participants: 15
      },
      assert: "record_successfully_inserted",
      enforceSecurity: false
    });

    // Step 2b: Insert a session (setup data)
    const session = atf.server.recordInsert({
      $id: Now.ID["security_insert_session"],
      table: "x_1371958_test_jso_training_session",
      fieldValues: {
        course: course.record_id,
        start_date: "2025-08-01 09:00:00",
        end_date: "2025-08-01 15:00:00",
        location: "Room C",
        available_seats: 10,
        status: "open"
      },
      assert: "record_successfully_inserted",
      enforceSecurity: false
    });

    // Step 3: Insert an enrollment for user A
    const enrollmentA = atf.server.recordInsert({
      $id: Now.ID["security_insert_enrollment_a"],
      table: "x_1371958_test_jso_enrollment",
      fieldValues: {
        user: userA.user,
        session: session.record_id,
        status: "requested",
        request_date: "2025-07-20 10:00:00"
      },
      assert: "record_successfully_inserted",
      enforceSecurity: false
    });

    // Step 4: Create user B (impersonate to switch context)
    atf.server.createUser({
      $id: Now.ID["security_create_user_b"],
      firstName: "UserB",
      lastName: "Tester",
      fieldValues: {
        user_name: "security_user_b",
        email: "user_b_tester@example.com",
        active: true
      },
      groups: [],
      roles: [],
      impersonate: true
    });

    // Step 5: Query enrollments as user B with security enforced
    // User B should NOT be able to see user A's enrollment due to ACL
    atf.server.recordQuery({
      $id: Now.ID["security_query_enrollment_b"],
      table: "x_1371958_test_jso_enrollment",
      fieldValues: `sys_id=${enrollmentA.record_id}`,
      assert: "no_records_match_query",
      enforceSecurity: true
    });
  }
);
