const contactForm = document.getElementById("contact-form");
const contactName = document.getElementById("contact-name");
const contactEmail = document.getElementById("contact-email");
const contactSubject = document.getElementById("contact-subject");
const contactMessage = document.getElementById("contact-message");
const contactResult = document.getElementById("contact-result");

if (currentUser !== null) {
  contactName.value = currentUser.name;
  contactEmail.value = currentUser.email;
}

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  clearErrors(contactForm);
  contactResult.innerHTML = "";
  let valid = true;

  if (contactName.value.trim().length < 2) {
    showError(contactName, "Please enter your name.");
    valid = false;
  }
  if (!isValidEmail(contactEmail.value.trim())) {
    showError(contactEmail, "Please enter a valid email address.");
    valid = false;
  }
  if (contactSubject.value === "") {
    showError(contactSubject, "Please choose a subject.");
    valid = false;
  }
  if (contactMessage.value.trim().length < 10) {
    showError(contactMessage, "Your message must be at least 10 characters.");
    valid = false;
  }
  if (!valid) {
    return;
  }

  messages.push({
    id: new Date().getTime(),
    name: contactName.value.trim(),
    email: contactEmail.value.trim(),
    subject: contactSubject.value,
    message: contactMessage.value.trim(),
    date: todayString()
  });
  saveMessages();

  showAlert(contactResult, "success", "Thank you, " + contactName.value.trim() +
    "! Your message was received. We will reply by email soon.");
  contactForm.reset();
});
