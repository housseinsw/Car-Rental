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
