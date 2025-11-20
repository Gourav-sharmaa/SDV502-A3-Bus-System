const { calculateFare } = require("../src/bus");

describe("Fare Calculation Tests", () => {

  test("calculates correct fare for valid seats", () => {
    expect(calculateFare(3, 10)).toBe(30);
  });

  test("throws error for invalid seat number", () => {
    expect(() => calculateFare(0, 10)).toThrow("Invalid seats");
  });

  test("throws error for invalid price", () => {
    expect(() => calculateFare(2, -5)).toThrow("Invalid price");
  });

});
