import { gs, GlideRecord } from "@servicenow/glide";

export function checkAvailableSeats(current, previous) {
    var sessionId = current.getValue("session");

    if (sessionId) {
        var sessionGR = new GlideRecord("x_1371958_test_jso_training_session");
        if (sessionGR.get(sessionId)) {
            var availableSeats = parseInt(sessionGR.getValue("available_seats"), 10);
            if (availableSeats <= 0) {
                current.setAbortAction(true);
                gs.addErrorMessage("Cannot enroll: No available seats remaining for this session.");
            }
        }
    }
}
