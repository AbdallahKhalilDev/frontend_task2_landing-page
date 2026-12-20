// Mobile menu

const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");
const menuIcon = menuToggle.querySelector("i");

function setMenu(isOpen) {
  navLinks.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  // swap the icon between menu icon and X
  menuIcon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
}

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.contains("open");
  setMenu(!isOpen);
});

// Close the menu when any link inside it is clicked
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

// Contact form validation
const form = document.querySelector("#contactForm");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const successMsg = document.querySelector("#formSuccess");


const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Shows or clears the error for one field. Returns true if the field is valid.
function showError(input, message) {
  const errorEl = document.querySelector(`#${input.id}Error`);
  errorEl.textContent = message;
  input.classList.toggle("invalid", message !== "");
  return message === "";
}

function validateName() {
  const value = nameInput.value.trim();
  if (value === "") return showError(nameInput, "Please enter your name.");
  if (value.length < 2) return showError(nameInput, "Name must be at least 2 characters.");
  return showError(nameInput, "");
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (value === "") return showError(emailInput, "Please enter your email.");
  if (!emailPattern.test(value)) return showError(emailInput, "Please enter a valid email address.");
  return showError(emailInput, "");
}

function validateMessage() {
  const value = messageInput.value.trim();
  if (value === "") return showError(messageInput, "Please write a message.");
  if (value.length < 10) return showError(messageInput, "Message must be at least 10 characters.");
  return showError(messageInput, "");
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stops the browser from reloading the page

  // Run all three so that every error shows at once
  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isMessageValid = validateMessage();

  if (isNameValid && isEmailValid && isMessageValid) {
    successMsg.textContent = `Thanks, ${nameInput.value.trim()}! We'll get back to you soon.`;
    form.reset();
  } else {
    successMsg.textContent = "";
  }
});

// Live feedback: re check a field as the user types, once it has shown an error
[
  [nameInput, validateName],
  [emailInput, validateEmail],
  [messageInput, validateMessage],
].forEach(([input, validate]) => {
  input.addEventListener("input", () => {
    if (input.classList.contains("invalid")) validate();
  });
});

// Extra: header shadow + back-to-top button  
const header = document.querySelector("#header");
const backToTop = document.querySelector("#backToTop");

window.addEventListener("scroll", () => {
  const y = window.scrollY; // how many pixels the page has been scrolled
  header.classList.toggle("scrolled", y > 10);
  backToTop.classList.toggle("show", y > 500);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// footer year
document.querySelector("#year").textContent = new Date().getFullYear();
