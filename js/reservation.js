
const reservationForm = document.getElementById("reservation-form");
const carSelect = document.getElementById("car");
const pickupInput = document.getElementById("pickup-date");
const returnInput = document.getElementById("return-date");
const nameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const notesInput = document.getElementById("notes");
const formMessage = document.getElementById("form-message");
const customer = getCurrentUser();

getCars().forEach(function (car) {
  if (car.available) {
    const option = document.createElement("option");
    option.value = car.id;
    option.textContent = car.name + " ($" + car.pricePerDay + "/day)";
    carSelect.appendChild(option);
  }
});

const carFromDetails = getCarById(loadData("selectedCarId", 0));
if (carFromDetails !== null && carFromDetails.available) {
  carSelect.value = carFromDetails.id;
}

pickupInput.min = todayString();
returnInput.min = todayString();

if (customer === null) {
  document.getElementById("login-notice").classList.remove("hidden");
  document.getElementById("submit-button").disabled = true;
  document.getElementById("login-link").addEventListener("click", function () {
    saveData("redirectAfterLogin", "reservation.html");
  });
} else {
  nameInput.value = customer.name;
  emailInput.value = customer.email;
}

function updateSummary() {
  const car = getCarById(carSelect.value);
  let days = 0;
  if (pickupInput.value !== "" && returnInput.value !== "") {
    days = daysBetween(pickupInput.value, returnInput.value);
  }
  if (days < 0) {
    days = 0;
  }
  document.getElementById("summary-days").textContent = days;

  const summaryImage = document.getElementById("summary-image");
  if (car === null) {
    summaryImage.src = "images/placeholder.svg";
    document.getElementById("summary-name").textContent = "Select a car";
    document.getElementById("summary-rate").textContent = "$0";
    document.getElementById("total").textContent = "$0";
  } else {
    summaryImage.src = car.image;
    document.getElementById("summary-name").textContent = car.name;
    document.getElementById("summary-rate").textContent = "$" + car.pricePerDay;
    document.getElementById("total").textContent = "$" + days * car.pricePerDay;
  }
}

carSelect.addEventListener("change", updateSummary);
pickupInput.addEventListener("change", function () {
  // The return date must come after the pick-up date
  returnInput.min = pickupInput.value;
  updateSummary();
});
returnInput.addEventListener("change", updateSummary);
updateSummary();

reservationForm.addEventListener("submit", function (event) {
  event.preventDefault();
  clearErrors(reservationForm);
  formMessage.innerHTML = "";

  const today = todayString();
  let valid = true;

  if (carSelect.value === "") {
    showError(carSelect, "Please choose a car.");
    valid = false;
  }

  if (pickupInput.value === "") {
    showError(pickupInput, "Please choose a pick-up date.");
    valid = false;
  } else if (pickupInput.value < today) {
    showError(pickupInput, "The pick-up date cannot be in the past.");
    valid = false;
  }

  if (returnInput.value === "") {
    showError(returnInput, "Please choose a return date.");
    valid = false;
  } else if (pickupInput.value !== "" && returnInput.value <= pickupInput.value) {
    showError(returnInput, "The return date must be after the pick-up date.");
    valid = false;
  } else if (pickupInput.value !== "" && daysBetween(pickupInput.value, returnInput.value) > 30) {
    showError(returnInput, "A rental can be at most 30 days.");
    valid = false;
  }

  if (nameInput.value.trim().length < 3) {
    showError(nameInput, "Please enter your full name (at least 3 letters).");
    valid = false;
  }

  if (!isValidEmail(emailInput.value.trim())) {
    showError(emailInput, "Please enter a valid email address.");
    valid = false;
  }

  if (!isValidPhone(phoneInput.value.trim())) {
    showError(phoneInput, "Please enter a valid phone number (8 to 15 digits).");
    valid = false;
  }

  // The car must be free on the chosen dates
  if (valid && isCarBooked(carSelect.value, pickupInput.value, returnInput.value)) {
    showError(pickupInput, "This car is already booked on some of these dates. See its details page for booked dates.");
    valid = false;
  }

  if (!valid) {
    return;
  }

  const car = getCarById(carSelect.value);
  const days = daysBetween(pickupInput.value, returnInput.value);

  const reservation = {
    id: new Date().getTime(),
    carId: car.id,
    carName: car.name,
    userEmail: customer.email,
    fullName: nameInput.value.trim(),
    email: emailInput.value.trim(),
    phone: phoneInput.value.trim(),
    notes: notesInput.value.trim(),
    pickupDate: pickupInput.value,
    returnDate: returnInput.value,
    days: days,
    total: days * car.pricePerDay,
    status: "pending",
    createdAt: todayString()
  };

  const reservations = getReservations();
  reservations.push(reservation);
  saveReservations(reservations);

  reservationForm.reset();
  nameInput.value = customer.name;
  emailInput.value = customer.email;
  updateSummary();

  showAlert(formMessage, "success", "Your request for the " + car.name + " (" + days + " days, $" +
    reservation.total + ") was sent. You can follow it on the My Reservations page.");
});
