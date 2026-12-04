
const carList = document.getElementById("car-list");
const resultCount = document.getElementById("result-count");
const searchInput = document.getElementById("search");
const typeFilter = document.getElementById("type-filter");
const transmissionFilter = document.getElementById("transmission-filter");
const sortSelect = document.getElementById("sort");
const availableOnly = document.getElementById("available-only");

const typeFromHome = loadData("searchType", "");
if (typeFromHome !== "") {
  typeFilter.value = typeFromHome;
  localStorage.removeItem("searchType");
}

function showCars() {
  const text = searchInput.value.trim().toLowerCase();

  const cars = getCars().filter(function (car) {
    const matchesName = car.name.toLowerCase().indexOf(text) !== -1;
    const matchesType = typeFilter.value === "" || car.type === typeFilter.value;
    const matchesTransmission = transmissionFilter.value === "" || car.transmission === transmissionFilter.value;
    const matchesAvailable = !availableOnly.checked || car.available;
    return matchesName && matchesType && matchesTransmission && matchesAvailable;
  });

  if (sortSelect.value === "low") {
    cars.sort(function (a, b) {
      return a.pricePerDay - b.pricePerDay;
    });
  } else if (sortSelect.value === "high") {
    cars.sort(function (a, b) {
      return b.pricePerDay - a.pricePerDay;
    });
  }

  carList.innerHTML = "";

  if (cars.length === 0) {
    resultCount.textContent = "";
    carList.appendChild(makeElement("p", "empty-state", "No cars match your search. Try changing the filters."));
    return;
  }

  if (cars.length === 1) {
    resultCount.textContent = "1 car found";
  } else {
    resultCount.textContent = cars.length + " cars found";
  }

  cars.forEach(function (car) {
    carList.appendChild(createCarCard(car));
  });
}

searchInput.addEventListener("input", showCars);
typeFilter.addEventListener("change", showCars);
transmissionFilter.addEventListener("change", showCars);
sortSelect.addEventListener("change", showCars);
availableOnly.addEventListener("change", showCars);

showCars();
