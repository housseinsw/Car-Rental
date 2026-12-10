const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const pageMessage = document.getElementById("page-message");

function goToNextPage(user) {
  const nextPage = localStorage.getItem("redirectAfterLogin");
  localStorage.removeItem("redirectAfterLogin");
  if (nextPage !== null) {
    window.location.href = nextPage;
  } else if (user.role === "admin") {
    window.location.href = "dashboard.html";
  } else {
    window.location.href = "cars.html";
  }
}

if (currentUser !== null) {
  showAlert(pageMessage, "info", "You are logged in as " + currentUser.name +
    ". Use Logout in the menu to switch accounts.");
}

document.getElementById("show-password").addEventListener("change", function () {
  const passwordField = document.getElementById("login-password");
  if (this.checked) {
    passwordField.type = "text";
  } else {
    passwordField.type = "password";
  }
});

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();
  clearErrors(loginForm);

  const emailField = document.getElementById("login-email");
  const passwordField = document.getElementById("login-password");
  const email = emailField.value.trim().toLowerCase();
  const password = passwordField.value;
  let valid = true;

  if (!isValidEmail(email)) {
    showError(emailField, "Please enter a valid email address.");
    valid = false;
  }
  if (password === "") {
    showError(passwordField, "Please enter your password.");
    valid = false;
  }
  if (!valid) {
    return;
  }

  let foundUser = null;
  for (let i = 0; i < users.length; i++) {
    if (users[i].email === email && users[i].password === password) {
      foundUser = users[i];
    }
  }

  if (foundUser === null) {
    showError(passwordField, "Wrong email or password.");
    return;
  }

  currentUser = foundUser;
  saveCurrentUser();
  goToNextPage(currentUser);
});

signupForm.addEventListener("submit", function (event) {
  event.preventDefault();
  clearErrors(signupForm);

  const nameField = document.getElementById("signup-name");
  const emailField = document.getElementById("signup-email");
  const passwordField = document.getElementById("signup-password");
  const confirmField = document.getElementById("signup-confirm");

  const name = nameField.value.trim();
  const email = emailField.value.trim().toLowerCase();
  const password = passwordField.value;
  let valid = true;

  if (name.length < 3) {
    showError(nameField, "Please enter your full name (at least 3 letters).");
    valid = false;
  }

  let emailTaken = false;
  for (let i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      emailTaken = true;
    }
  }

  if (!isValidEmail(email)) {
    showError(emailField, "Please enter a valid email address.");
    valid = false;
  } else if (emailTaken) {
    showError(emailField, "An account with this email already exists. Please log in.");
    valid = false;
  }

  if (password.length < 6) {
    showError(passwordField, "The password must be at least 6 characters.");
    valid = false;
  } else if (!hasLettersAndNumbers(password)) {
    showError(passwordField, "The password must contain letters and numbers.");
    valid = false;
  }

  if (confirmField.value === "") {
    showError(confirmField, "Please confirm your password.");
    valid = false;
  } else if (confirmField.value !== password) {
    showError(confirmField, "The passwords do not match.");
    valid = false;
  }

  if (!valid) {
    return;
  }

  const newUser = { name: name, email: email, password: password, role: "customer" };
  users.push(newUser);
  saveUsers();
  currentUser = newUser;
  saveCurrentUser();
  goToNextPage(currentUser);
});
