document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const destination = document.getElementById("destination").value;
  const seats = parseInt(document.getElementById("seats").value, 10);

  const pricePerSeat = 10;

  if (name && destination && seats > 0) {
    const totalFare = seats * pricePerSeat;
    document.getElementById("message").innerText =
      `Booking confirmed for ${name} to ${destination}. ` +
      `Seats: ${seats}. Total fare: $${totalFare}.`;
  } else {
    document.getElementById("message").innerText =
      "Please fill in all fields correctly.";
  }
});
