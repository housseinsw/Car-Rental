const savedCarId = localStorage.getItem("selectedCarId");
const selectedCar = findCarById(Number(savedCarId));

if (selectedCar === undefined) {
  document.getElementById("car-not-found").classList.remove("hidden");
} else {
  document.getElementById("car-content").classList.remove("hidden");
  document.title = selectedCar.name + " | DriveEasy Car Rental";

  const detailsImage = document.getElementById("details-image");
  detailsImage.src = selectedCar.image;
  detailsImage.alt = selectedCar.name;
  document.getElementById("details-badge").appendChild(makeAvailabilityBadge(selectedCar));
  document.getElementById("details-name").textContent = selectedCar.name;
  document.getElementById("details-description").textContent = selectedCar.description;
  document.getElementById("details-price").textContent = "$" + selectedCar.pricePerDay;

  const reserveButton = document.getElementById("reserve-button");
  if (selectedCar.available) {
    reserveButton.addEventListener("click", function () {
      openCarPage(selectedCar.id, "reservation.html");
    });
  } else {
    reserveButton.disabled = true;
    reserveButton.textContent = "Currently Not Available";
  }

  document.getElementById("spec-type").textContent = selectedCar.type;
  document.getElementById("spec-year").textContent = selectedCar.year;
  document.getElementById("spec-seats").textContent = selectedCar.seats;
  document.getElementById("spec-transmission").textContent = selectedCar.transmission;
  document.getElementById("spec-fuel").textContent = selectedCar.fuel;
  document.getElementById("spec-price").textContent = "$" + selectedCar.pricePerDay;

  const today = todayString();
  const bookings = getActiveReservations(selectedCar.id).filter(function (r) {
    return r.returnDate >= today;
  });
  bookings.sort(function (a, b) {
    if (a.pickupDate < b.pickupDate) {
      return -1;
    }
    return 1;
  });

  const bookedList = document.getElementById("booked-list");
  if (bookings.length === 0) {
    bookedList.appendChild(makeElement("li", "", "No upcoming bookings. Any dates are free."));
  } else {
    bookings.forEach(function (r) {
      bookedList.appendChild(makeElement("li", "", r.pickupDate + " to " + r.returnDate));
    });
  }
}
