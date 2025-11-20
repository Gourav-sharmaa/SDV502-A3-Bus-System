const { isValidBooking, buildConfirmationMessage } = require("../src/bus");

describe("Booking Validation Tests", () => {

  test("valid booking returns true", () => {
    expect(isValidBooking("John", "Nelson", 2)).toBe(true);
  });

  test("invalid booking returns false", () => {
    expect(isValidBooking("", "Nelson", 2)).toBe(false);
  });

  test("confirmation message is formatted correctly", () => {
    const msg = buildConfirmationMessage("John", "Nelson", 2, 10);
    expect(msg).toBe("Booking confirmed for John to Nelson. Seats: 2. Total fare: $20.");
  });

});
