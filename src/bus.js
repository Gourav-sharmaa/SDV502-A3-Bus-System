function calculateFare(seats, pricePerSeat = 10) {
  if (!Number.isInteger(seats) || seats <= 0) throw new Error("Invalid seats");
  if (typeof pricePerSeat !== "number" || pricePerSeat <= 0) throw new Error("Invalid price");
  return +(seats * pricePerSeat).toFixed(2);
}

function hasAvailableSeats(totalSeats, requestedSeats) {
  if (!Number.isInteger(totalSeats) || totalSeats < 0) throw new Error("Invalid totalSeats");
  if (!Number.isInteger(requestedSeats) || requestedSeats <= 0) throw new Error("Invalid requestedSeats");
  return requestedSeats <= totalSeats;
}

function isValidBooking(name, destination, seats) {
  const okName = typeof name === "string" && name.trim().length > 0;
  const okDest = typeof destination === "string" && destination.trim().length > 0;
  const okSeats = Number.isInteger(seats) && seats > 0;
  return okName && okDest && okSeats;
}

function buildConfirmationMessage(name, destination, seats, pricePerSeat = 10) {
  const total = calculateFare(seats, pricePerSeat);
  return `Booking confirmed for ${name} to ${destination}. Seats: ${seats}. Total fare: $${total}.`;
}

module.exports = {
  calculateFare,
  hasAvailableSeats,
  isValidBooking,
  buildConfirmationMessage,
};
