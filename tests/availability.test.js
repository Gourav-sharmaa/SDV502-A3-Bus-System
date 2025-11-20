const { hasAvailableSeats } = require("../src/bus");

describe("Seat Availability Tests", () => {

  test("returns true when seats are available", () => {
    expect(hasAvailableSeats(40, 5)).toBe(true);
  });

  test("returns false when seats are NOT available", () => {
    expect(hasAvailableSeats(10, 15)).toBe(false);
  });

  test("throws error for invalid seat inputs", () => {
    expect(() => hasAvailableSeats(-1, 5)).toThrow("Invalid totalSeats");
  });

});
