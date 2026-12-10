const reservationList = document.getElementById("reservation-list");

function cancelReservation(id) {
  for (let i = 0; i < reservations.length; i++) {
    if (reservations[i].id === id && reservations[i].status === "pending") {
      reservations[i].status = "cancelled";
    }
  }
  saveReservations();
  showReservations();
}

function createReservationCard(r) {
  const card = makeElement("article", "reservation card");

  const car = findCarById(r.carId);
  const image = document.createElement("img");
  if (car === undefined) {
    image.src = "images/placeholder.svg";
  } else {
    image.src = car.image;
  }
  image.alt = r.carName;
  card.appendChild(image);

  const info = makeElement("div", "reservation-info");

  const titleRow = makeElement("div", "card-title-row");
  titleRow.appendChild(makeElement("h3", "", r.carName));
  titleRow.appendChild(makeElement("span", "badge badge-" + r.status, r.status));
  info.appendChild(titleRow);

  info.appendChild(makeElement("p", "", "Dates: " + r.pickupDate + " to " + r.returnDate + " (" + r.days + " days)"));
  info.appendChild(makeElement("p", "", "Total: $" + r.total));
  info.appendChild(makeElement("p", "note", "Request #" + r.id + " · sent on " + r.createdAt));

  if (r.status === "pending") {
    const cancelButton = makeElement("button", "btn btn-danger btn-small", "Cancel Request");
    cancelButton.type = "button";
    cancelButton.addEventListener("click", function () {
      cancelReservation(r.id);
    });
    info.appendChild(cancelButton);
  }

  card.appendChild(info);
  return card;
}

function showReservations() {
  reservationList.innerHTML = "";

  let shown = 0;
  for (let i = reservations.length - 1; i >= 0; i--) {
    if (reservations[i].userEmail === currentUser.email) {
      reservationList.appendChild(createReservationCard(reservations[i]));
      shown++;
    }
  }

  if (shown === 0) {
    const empty = makeElement("div", "empty-state card card-body");
    empty.appendChild(makeElement("p", "", "No reservations to show here."));
    const browse = makeElement("a", "btn", "Browse Cars");
    browse.href = "cars.html";
    empty.appendChild(browse);
    reservationList.appendChild(empty);
  }
}

if (currentUser === null) {
  document.getElementById("login-required").classList.remove("hidden");
  document.getElementById("login-link").addEventListener("click", function () {
    localStorage.setItem("redirectAfterLogin", "my-reservations.html");
  });
} else {
  showReservations();
}
