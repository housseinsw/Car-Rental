const carForm = document.getElementById("car-form");
const vehicleTable = document.getElementById("vehicle-table");
const requestTable = document.getElementById("request-table");
const requestFilter = document.getElementById("request-filter");
const cancelEditButton = document.getElementById("cancel-edit");
const carFormMessage = document.getElementById("car-form-message");

const carIdField = document.getElementById("car-id");
const carNameField = document.getElementById("car-name");
const carTypeField = document.getElementById("car-type");
const carYearField = document.getElementById("car-year");
const carSeatsField = document.getElementById("car-seats");
const carTransmissionField = document.getElementById("car-transmission");
const carFuelField = document.getElementById("car-fuel");
const carPriceField = document.getElementById("car-price");
const carImageField = document.getElementById("car-image");
const carDescriptionField = document.getElementById("car-description");
const carAvailableField = document.getElementById("car-available");

function showStats() {
  let available = 0;
  let pending = 0;

  cars.forEach(function (car) {
    if (car.available) {
      available++;
    }
  });
  reservations.forEach(function (r) {
    if (r.status === "pending") {
      pending++;
    }
  });

  document.getElementById("count-cars").textContent = cars.length;
  document.getElementById("count-available").textContent = available;
  document.getElementById("count-pending").textContent = pending;
}

function addCell(row, text) {
  const cell = document.createElement("td");
  cell.textContent = text;
  row.appendChild(cell);
  return cell;
}

function makeButton(text, className, onClick) {
  const button = makeElement("button", "btn btn-small " + className, text);
  button.type = "button";
  button.addEventListener("click", onClick);
  return button;
}

function showEmptyRow(table, columns, text) {
  const row = document.createElement("tr");
  const cell = addCell(row, text);
  cell.colSpan = columns;
  cell.className = "empty-state";
  table.appendChild(row);
}

function changeAvailability(id) {
  for (let i = 0; i < cars.length; i++) {
    if (cars[i].id === id) {
      cars[i].available = !cars[i].available;
    }
  }
  saveCars();
  refresh();
}

function deleteCar(id) {
  for (let i = 0; i < cars.length; i++) {
    if (cars[i].id === id) {
      cars.splice(i, 1);
      break;
    }
  }
  saveCars();
  refresh();
}

function showVehicles() {
  vehicleTable.innerHTML = "";

  if (cars.length === 0) {
    showEmptyRow(vehicleTable, 5, "No vehicles yet. Add one above.");
    return;
  }

  cars.forEach(function (car) {
    const row = document.createElement("tr");

    const carCell = document.createElement("td");
    const carInfo = makeElement("div", "table-car");
    const image = document.createElement("img");
    image.src = car.image;
    image.alt = "";
    carInfo.appendChild(image);
    carInfo.appendChild(makeElement("span", "", car.name + " (" + car.year + ")"));
    carCell.appendChild(carInfo);
    row.appendChild(carCell);

    addCell(row, car.type);
    addCell(row, "$" + car.pricePerDay);
    addCell(row, "").appendChild(makeAvailabilityBadge(car));

    const actions = addCell(row, "");
    actions.className = "actions";
    actions.appendChild(makeButton("Edit", "btn-outline", function () {
      startEdit(car);
    }));

    let toggleText = "Mark available";
    if (car.available) {
      toggleText = "Mark unavailable";
    }
    actions.appendChild(makeButton(toggleText, "", function () {
      changeAvailability(car.id);
    }));

    const deleteButton = makeButton("Delete", "btn-danger", function () {
      if (deleteButton.textContent === "Delete") {
        deleteButton.textContent = "Click again to delete";
      } else {
        deleteCar(car.id);
      }
    });
    actions.appendChild(deleteButton);

    vehicleTable.appendChild(row);
  });
}

function setRequestStatus(id, status) {
  for (let i = 0; i < reservations.length; i++) {
    if (reservations[i].id === id) {
      reservations[i].status = status;
    }
  }
  saveReservations();
  refresh();
}

function showRequests() {
  // filter() makes a new array, so the saved reservations are not changed
  const visibleRequests = reservations.filter(function (r) {
    return requestFilter.value === "all" || r.status === requestFilter.value;
  });

  requestTable.innerHTML = "";

  if (visibleRequests.length === 0) {
    showEmptyRow(requestTable, 6, "No requests to show.");
    return;
  }

  for (let i = visibleRequests.length - 1; i >= 0; i--) {
    const r = visibleRequests[i];
    const row = document.createElement("tr");

    const customerCell = addCell(row, r.fullName);
    customerCell.appendChild(makeElement("span", "note cell-note", r.email + " · " + r.phone));
    if (r.notes !== "") {
      customerCell.appendChild(makeElement("span", "note cell-note", "Note: " + r.notes));
    }

    addCell(row, r.carName);
    const datesCell = addCell(row, r.pickupDate + " to " + r.returnDate);
    datesCell.appendChild(makeElement("span", "note cell-note", r.days + " days"));
    addCell(row, "$" + r.total);
    addCell(row, "").appendChild(makeElement("span", "badge badge-" + r.status, r.status));

    const actions = addCell(row, "");
    actions.className = "actions";
    if (r.status === "pending") {
      actions.appendChild(makeButton("Approve", "btn-success", function () {
        setRequestStatus(r.id, "approved");
      }));
      actions.appendChild(makeButton("Reject", "btn-danger", function () {
        setRequestStatus(r.id, "rejected");
      }));
    } else {
      actions.textContent = "-";
    }

    requestTable.appendChild(row);
  }
}

function showMessages() {
  const list = document.getElementById("message-list");
  list.innerHTML = "";

  if (messages.length === 0) {
    list.appendChild(makeElement("p", "note", "No messages yet."));
    return;
  }

  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i];
    const box = makeElement("div", "message");
    box.appendChild(makeElement("p", "message-title", m.subject + " from " + m.name + " (" + m.email + ") · " + m.date));
    box.appendChild(makeElement("p", "", m.message));
    list.appendChild(box);
  }
}

function refresh() {
  showStats();
  showVehicles();
  showRequests();
  showMessages();
}

carImages.forEach(function (path) {
  const option = document.createElement("option");
  option.value = path;
  option.textContent = path.replace("images/", "");
  carImageField.appendChild(option);
});

function resetForm() {
  carForm.reset();
  clearErrors(carForm);
  carIdField.value = "";
  carAvailableField.checked = true;
  carImageField.value = "images/placeholder.svg";
  document.getElementById("car-form-title").textContent = "Add a Vehicle";
  document.getElementById("car-submit").textContent = "Add Vehicle";
  cancelEditButton.classList.add("hidden");
}

function startEdit(car) {
  resetForm();
  carFormMessage.innerHTML = "";
  carIdField.value = car.id;
  carNameField.value = car.name;
  carTypeField.value = car.type;
  carYearField.value = car.year;
  carSeatsField.value = car.seats;
  carTransmissionField.value = car.transmission;
  carFuelField.value = car.fuel;
  carPriceField.value = car.pricePerDay;
  carImageField.value = car.image;
  carDescriptionField.value = car.description;
  carAvailableField.checked = car.available;
  document.getElementById("car-form-title").textContent = "Edit " + car.name;
  document.getElementById("car-submit").textContent = "Save Changes";
  cancelEditButton.classList.remove("hidden");
  window.scrollTo(0, 0);
}

cancelEditButton.addEventListener("click", resetForm);

carForm.addEventListener("submit", function (event) {
  event.preventDefault();
  clearErrors(carForm);
  carFormMessage.innerHTML = "";

  const year = Number(carYearField.value);
  const seats = Number(carSeatsField.value);
  const price = Number(carPriceField.value);
  let valid = true;

  if (carNameField.value.trim().length < 2) {
    showError(carNameField, "Please enter the car name.");
    valid = false;
  }
  if (carYearField.value === "" || year < 2000 || year > 2030) {
    showError(carYearField, "Enter a year between 2000 and 2030.");
    valid = false;
  }
  if (carSeatsField.value === "" || seats < 2 || seats > 15) {
    showError(carSeatsField, "Enter 2 to 15 seats.");
    valid = false;
  }
  if (carPriceField.value === "" || price <= 0) {
    showError(carPriceField, "Enter a price greater than 0.");
    valid = false;
  }
  if (!valid) {
    return;
  }

  const carData = {
    id: 0,
    name: carNameField.value.trim(),
    type: carTypeField.value,
    year: year,
    seats: seats,
    transmission: carTransmissionField.value,
    fuel: carFuelField.value,
    pricePerDay: price,
    available: carAvailableField.checked,
    image: carImageField.value,
    description: carDescriptionField.value.trim()
  };

  let message = "";

  if (carIdField.value === "") {
    let maxId = 0;
    cars.forEach(function (c) {
      if (c.id > maxId) {
        maxId = c.id;
      }
    });
    carData.id = maxId + 1;
    cars.push(carData);
    message = carData.name + " was added.";
  } else {
    // Existing car: replace it
    carData.id = Number(carIdField.value);
    for (let i = 0; i < cars.length; i++) {
      if (cars[i].id === carData.id) {
        cars[i] = carData;
      }
    }
    message = carData.name + " was updated.";
  }

  saveCars();
  resetForm();
  refresh();
  showAlert(carFormMessage, "success", message);
});

requestFilter.addEventListener("change", showRequests);

if (isAdmin()) {
  document.getElementById("dashboard-content").classList.remove("hidden");
  resetForm();
  refresh();
} else {
  document.getElementById("access-denied").classList.remove("hidden");
  document.getElementById("login-link").addEventListener("click", function () {
    localStorage.setItem("redirectAfterLogin", "dashboard.html");
  });
}
