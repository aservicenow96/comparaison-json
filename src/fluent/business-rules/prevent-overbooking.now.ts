import "@servicenow/sdk/global";
import { BusinessRule } from "@servicenow/sdk/core";
import { checkAvailableSeats } from "../../server/check-available-seats.js";

BusinessRule({
    $id: Now.ID["x_1371958_test_jso_br_prevent_overbooking"],
    name: "Prevent Enrollment If No Seats",
    table: "x_1371958_test_jso_enrollment",
    action: ["insert"],
    when: "before",
    order: 100,
    active: true,
    script: checkAvailableSeats,
});
