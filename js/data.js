const defaultCars = [
  {
    id: 1,
    name: "Toyota Corolla",
    type: "Sedan",
    year: 2022,
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    pricePerDay: 35,
    available: true,
    image: "images/corolla.jpg",
    description: "The world's best-selling sedan. Comfortable, quiet and very economical, with a large trunk, Apple CarPlay / Android Auto and Toyota Safety Sense driver assists. A great choice for city driving and trips to the mountains."
  },
  {
    id: 2,
    name: "Hyundai Tucson",
    type: "SUV",
    year: 2023,
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    pricePerDay: 55,
    available: true,
    image: "images/tucson.jpg",
    description: "A modern compact SUV with a bold design, high driving position and a spacious 5-seat cabin. Its big trunk fits family luggage easily, and it comes with a touchscreen, rear camera and lane-keeping assist."
  },
  {
    id: 3,
    name: "Kia Picanto",
    type: "Hatchback",
    year: 2024,
    seats: 4,
    transmission: "Manual",
    fuel: "Petrol",
    pricePerDay: 25,
    available: true,
    image: "images/picanto.jpg",
    description: "A small, nimble city car that is easy to park in busy streets and very light on fuel. Our most affordable option, ideal for students and short trips around town."
  },
  {
    id: 4,
    name: "Mercedes-Benz C-Class",
    type: "Luxury",
    year: 2023,
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    pricePerDay: 110,
    available: true,
    image: "images/c-class.jpg",
    description: "A premium sedan with a refined leather interior, large digital displays, ambient lighting and a smooth, powerful ride. Perfect for business trips, weddings and special occasions."
  },
  {
    id: 5,
    name: "Toyota HiAce",
    type: "Van",
    year: 2018,
    seats: 12,
    transmission: "Manual",
    fuel: "Diesel",
    pricePerDay: 80,
    available: true,
    image: "images/hiace.jpg",
    description: "A tough and reliable 12-seat van for groups, tours, airport transfers and moving lots of luggage. Its diesel engine is strong and economical on long journeys."
  },
  {
    id: 6,
    name: "Nissan Sunny",
    type: "Sedan",
    year: 2022,
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    pricePerDay: 30,
    available: true,
    image: "images/sunny.jpg",
    description: "An economical family sedan with generous rear legroom and a roomy trunk. Smooth automatic gearbox and low fuel consumption make it a smart choice for daily use."
  },
  {
    id: 7,
    name: "Toyota Land Cruiser 300",
    type: "SUV",
    year: 2022,
    seats: 7,
    transmission: "Automatic",
    fuel: "Diesel",
    pricePerDay: 120,
    available: false,
    image: "images/land-cruiser.jpg",
    description: "A legendary 7-seat 4x4 with a powerful twin-turbo engine and serious off-road ability. Luxurious inside and built for long road trips, mountains and rough roads."
  },
  {
    id: 8,
    name: "Volkswagen Golf",
    type: "Hatchback",
    year: 2021,
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    pricePerDay: 40,
    available: true,
    image: "images/golf.jpg",
    description: "A sporty and practical hatchback with precise handling, a high-quality digital cockpit and comfortable seats. Fun to drive in the city and stable on the highway."
  }
];

const defaultUsers = [
  { name: "Admin", email: "admin@driveeasy.com", password: "admin123", role: "admin" }
];

const carImages = [
  "images/corolla.jpg", "images/tucson.jpg", "images/picanto.jpg", "images/c-class.jpg",
  "images/hiace.jpg", "images/sunny.jpg", "images/land-cruiser.jpg", "images/golf.jpg",
  "images/placeholder.svg"
];

function loadCars() {
  try {
    const raw = localStorage.getItem("cars");
    if (raw === null) return defaultCars;   // first visit: use the sample cars
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return defaultCars;
    return data.filter(function(car) {
      return car !== null && typeof car === "object" &&
        !Array.isArray(car) &&
        typeof car.id === "number" &&
        typeof car.name === "string" &&
        typeof car.pricePerDay === "number" &&
        typeof car.available === "boolean";
    });
  } catch (error) {
    console.error("Unable to restore cars:", error);
    return defaultCars;
  }
}

let cars = loadCars();

function saveCars() {
  try {
    localStorage.setItem("cars", JSON.stringify(cars));
    return true;
  } catch (error) {
    console.error("Unable to save cars:", error);
    return false;
  }
}

function findCarById(id) {
  return cars.find(function(car) {
    return car.id === Number(id);
  });
}

function openCarPage(carId, page) {
  localStorage.setItem("selectedCarId", String(carId));
  window.location.href = page;
}
function loadReservations() {
  try {
    const raw = localStorage.getItem("reservations");
    if (raw === null) return [];
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.filter(function(reservation) {
      return reservation !== null && typeof reservation === "object" &&
        !Array.isArray(reservation) &&
        typeof reservation.id === "number" &&
        typeof reservation.carId === "number" &&
        typeof reservation.status === "string";
    });
  } catch (error) {
    console.error("Unable to restore reservations:", error);
    return [];
  }
}

let reservations = loadReservations();

function saveReservations() {
  try {
    localStorage.setItem("reservations", JSON.stringify(reservations));
    return true;
  } catch (error) {
    console.error("Unable to save reservations:", error);
    return false;
  }
}

function getActiveReservations(carId) {
  return reservations.filter(function(reservation) {
    return reservation.carId === Number(carId) &&
      (reservation.status === "pending" || reservation.status === "approved");
  });
}

function isCarBooked(carId, pickupDate, returnDate) {
  const active = getActiveReservations(carId);
  for (let i = 0; i < active.length; i++) {
    if (pickupDate < active[i].returnDate && returnDate > active[i].pickupDate) {
      return true;
    }
  }
  return false;
}

function loadUsers() {
  try {
    const raw = localStorage.getItem("users");
    if (raw === null) return defaultUsers;  
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return defaultUsers;
    return data.filter(function(user) {
      return user !== null && typeof user === "object" &&
        !Array.isArray(user) &&
        typeof user.name === "string" &&
        typeof user.email === "string" &&
        typeof user.password === "string";
    });
  } catch (error) {
    console.error("Unable to restore users:", error);
    return defaultUsers;
  }
}

let users = loadUsers();

function saveUsers() {
  try {
    localStorage.setItem("users", JSON.stringify(users));
    return true;
  } catch (error) {
    console.error("Unable to save users:", error);
    return false;
  }
}

function loadCurrentUser() {
  try {
    const raw = localStorage.getItem("currentUser");
    if (raw === null) return null;   // nobody is logged in
    const data = JSON.parse(raw);
    if (data === null || typeof data !== "object" || typeof data.email !== "string") return null;
    return data;
  } catch (error) {
    console.error("Unable to restore the logged-in user:", error);
    return null;
  }
}

let currentUser = loadCurrentUser();

function saveCurrentUser() {
  try {
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
    return true;
  } catch (error) {
    console.error("Unable to save the logged-in user:", error);
    return false;
  }
}

function logout() {
  localStorage.removeItem("currentUser");
  currentUser = null;
}

function isAdmin() {
  return currentUser !== null && currentUser.role === "admin";
}


function loadMessages() {
  try {
    const raw = localStorage.getItem("messages");
    if (raw === null) return [];
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.filter(function(message) {
      return message !== null && typeof message === "object" &&
        !Array.isArray(message) &&
        typeof message.name === "string" &&
        typeof message.message === "string";
    });
  } catch (error) {
    console.error("Unable to restore messages:", error);
    return [];
  }
}
let messages = loadMessages();

function saveMessages() {
  try {
    localStorage.setItem("messages", JSON.stringify(messages));
    return true;
  } catch (error) {
    console.error("Unable to save messages:", error);
    return false;
  }
}
function daysBetween(start, end) {
  const msPerDay = 1000 * 60 * 60 * 24;
  const difference = new Date(end).getTime() - new Date(start).getTime();
  return Math.round(difference / msPerDay);
}
function todayString() {
  const now = new Date();
  let month = now.getMonth() + 1;
  let day = now.getDate();
  if (month < 10) {
    month = "0" + month;
  }
  if (day < 10) {
    day = "0" + day;
  }
  return now.getFullYear() + "-" + month + "-" + day;
}

function isValidEmail(email) {
  const at = email.indexOf("@");
  const dot = email.lastIndexOf(".");
  if (email.indexOf(" ") !== -1) {
    return false;
  }
  return at > 0 && dot > at + 1 && dot < email.length - 1;
}

// A phone number: 8 to 15 digits, spaces allowed, may start with +
function isValidPhone(phone) {
  let digits = 0;
  for (let i = 0; i < phone.length; i++) {
    const ch = phone[i];
    if (ch >= "0" && ch <= "9") {
      digits++;
    } else if (ch === "+" && i === 0) {
      // allowed
    } else if (ch !== " ") {
      return false;
    }
  }
  return digits >= 8 && digits <= 15;
}
function hasLettersAndNumbers(text) {
  let hasLetter = false;
  let hasDigit = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i].toLowerCase();
    if (ch >= "a" && ch <= "z") {
      hasLetter = true;
    } else if (ch >= "0" && ch <= "9") {
      hasDigit = true;
    }
  }
  return hasLetter && hasDigit;
}

function showError(input, message) {
  const error = document.createElement("p");
  error.className = "error-message";
  error.textContent = message;
  input.parentElement.appendChild(error);
  input.classList.add("invalid");
}

function clearErrors(form) {
  const errors = form.querySelectorAll(".error-message");
  errors.forEach(function (error) {
    error.remove();
  });
  const fields = form.querySelectorAll(".invalid");
  fields.forEach(function (field) {
    field.classList.remove("invalid");
  });
}

function showAlert(container, type, text) {
  container.innerHTML = "";
  const box = document.createElement("div");
  box.className = "alert alert-" + type;
  box.textContent = text;
  container.appendChild(box);
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className !== "") {
    element.className = className;
  }
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}

function makeAvailabilityBadge(car) {
  if (car.available) {
    return makeElement("span", "badge badge-success", "Available");
  }
  return makeElement("span", "badge badge-danger", "Not available");
}

function createCarCard(car) {
  const card = makeElement("article", "card car-card");

  const image = makeElement("img", "car-image");
  image.src = car.image;
  image.alt = car.name;
  card.appendChild(image);

  const body = makeElement("div", "card-body");

  const titleRow = makeElement("div", "card-title-row");
  titleRow.appendChild(makeElement("h3", "", car.name));
  titleRow.appendChild(makeAvailabilityBadge(car));
  body.appendChild(titleRow);

  body.appendChild(makeElement("p", "car-meta", car.type + " · " + car.seats + " seats · " + car.transmission));

  const price = makeElement("p", "price", "$" + car.pricePerDay + " ");
  price.appendChild(makeElement("span", "", "/ day"));
  body.appendChild(price);

  const button = makeElement("button", "btn btn-block", "View Details");
  button.type = "button";
  button.addEventListener("click", function () {
    openCarPage(car.id, "car-details.html");
  });
  body.appendChild(button);

  card.appendChild(body);
  return card;
}
