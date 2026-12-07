const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

let currentPage = window.location.pathname.split("/").pop();
if (currentPage === "") {
  currentPage = "index.html";
}
const links = document.querySelectorAll(".nav-links a");
links.forEach(function (link) {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});

const loginLink = document.getElementById("nav-login");
if (currentUser !== null) {
  loginLink.textContent = "Logout (" + currentUser.name.split(" ")[0] + ")";
  loginLink.classList.remove("active");
  loginLink.addEventListener("click", function (event) {
    event.preventDefault();
    logout();
    window.location.href = "index.html";
  });
}

if (!isAdmin()) {
  document.getElementById("nav-dashboard").parentElement.classList.add("hidden");
}

document.getElementById("year").textContent = new Date().getFullYear();
