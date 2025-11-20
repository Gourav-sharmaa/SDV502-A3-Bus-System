const {
  calculateFare,
  hasAvailableSeats,
  isValidBooking,
  buildConfirmationMessage,
} = require("../src/bus");

describe("Bus ticketing core functions", () => {
  test("calculateFare: computes seats × price and rounds to 2dp", () => {
    expect(calculateFare(3, 10)).toBe(30);
    expect(calculateFare(3, 10.333)).toBe(31); 
  });

  test("calculateFare: validates inputs", () => {
    expect(() => calculateFare(0)).toThrow("Invalid seats");
    expect(() => calculateFare(-1)).toThrow("Invalid seats");
    expect(() => calculateFare(2, 0)).toThrow("Invalid price");
  });

  test("hasAvailableSeats: verifies seat availability", () => {
    expect(hasAvailableSeats(40, 3)).toBe(true);
    expect(hasAvailableSeats(2, 3)).toBe(false);
    expect(() => hasAvailableSeats(-1, 1)).toThrow("Invalid totalSeats");
    expect(() => hasAvailableSeats(10, 0)).toThrow("Invalid requestedSeats");
  });

  test("isValidBooking: true for valid inputs", () => {
    expect(isValidBooking("Alex", "Nelson", 2)).toBe(true);
    expect(isValidBooking("", "Nelson", 2)).toBe(false);
    expect(isValidBooking("Alex", "", 2)).toBe(false);
    expect(isValidBooking("Alex", "Nelson", 0)).toBe(false);
  });

  test("buildConfirmationMessage: correct format", () => {
    const msg = buildConfirmationMessage("Alex", "Nelson", 3, 10);
    expect(msg).toContain("Booking confirmed for Alex to Nelson");
    expect(msg).toContain("Seats: 3");
    expect(msg).toContain("Total fare: $30");
  });
});
