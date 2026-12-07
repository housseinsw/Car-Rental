undefined and it is skipped.
const featuredCarIds = [1, 2, 4];
const featuredContainer = document.getElementById("featured-cars");
for (let i = 0; i < featuredCarIds.length; i++) {
  const car = findCarById(featuredCarIds[i]);
  if (car !== undefined) {
    featuredContainer.appendChild(createCarCard(car));
  }
}

let availableCount = 0;
let lowestPrice = 0;
if (cars.length > 0) {
  lowestPrice = cars[0].pricePerDay;
}
for (let i = 0; i < cars.length; i++) {
  if (cars[i].available) {
    availableCount++;
  }
  if (cars[i].pricePerDay < lowestPrice) {
    lowestPrice = cars[i].pricePerDay;
  }
}
document.getElementById("stat-cars").textContent = cars.length;
document.getElementById("stat-available").textContent = availableCount;
document.getElementById("stat-price").textContent = "$" + lowestPrice;

document.getElementById("quick-search").addEventListener("submit", function (event) {
  event.preventDefault();
  localStorage.setItem("searchType", document.getElementById("quick-type").value);
  window.location.href = "cars.html";
});
