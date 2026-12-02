// 1. MOBILE MENU: open and close the menu with the button.
const menuButton = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuButton.addEventListener("click", function () {
  nav.classList.toggle("is-open");
});

// Close the menu after a link is clicked.
for (const link of nav.querySelectorAll("a")) {
  link.addEventListener("click", function () {
    nav.classList.remove("is-open");
  });
}

// 2. DARK MODE: switch the theme and remember it for next time.
const themeButton = document.getElementById("themeToggle");

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  themeButton.textContent = theme === "dark" ? "☀️" : "🌙";
}

setTheme(localStorage.getItem("theme") || "light"); // light if nothing is saved yet

themeButton.addEventListener("click", function () {
  const current = document.documentElement.getAttribute("data-theme");
  setTheme(current === "dark" ? "light" : "dark");
});

// 3. GALLERY VIEWER: show a clicked picture bigger.
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

for (const button of document.querySelectorAll(".gallery-item")) {
  button.addEventListener("click", function () {
    const picture = button.querySelector("img");
    lightboxImage.src = picture.src;
    lightboxImage.alt = picture.alt;
    lightbox.hidden = false;
  });
}

function closeLightbox() {
  lightbox.hidden = true;
}

// Close with the X button, by clicking the dark background, or with Escape.
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", function (event) {
  if (event.target === lightbox) {
    closeLightbox();
  }
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeLightbox();
  }
});

//  CONTACT FORM: validate the form and show a success message.
const contactForm = document.getElementById("contactForm");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const formSuccess = document.getElementById("formSuccess");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  let formIsValid = true;

  // Clear old messages first.
  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  formSuccess.textContent = "";

  if (document.getElementById("name").value.trim() === "") {
    nameError.textContent = "Please enter your name.";
    formIsValid = false;
  }
  const email = document.getElementById("email").value;
  if (!email.includes("@") || !email.includes(".")) {
    emailError.textContent = "Please enter a valid email address.";
    formIsValid = false;
  }
  if (document.getElementById("message").value.trim().length < 10) {
    messageError.textContent = "Please enter at least 10 characters.";
    formIsValid = false;
  }

  if (formIsValid) {
    contactForm.reset();
    formSuccess.textContent = "Thank you for your message.";
  }
});