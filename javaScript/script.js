const menuToggle = document.querySelector(".nav-toggle");
const navigation = document.querySelector("#nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  });
});

const form = document.querySelector("#contact-form");
const nameInput = form.querySelector("#name");
const formStatus = form.querySelector("#form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  nameInput.setCustomValidity(
    nameInput.value.trim() ? "" : "Please enter your name."
  );

  if (!form.checkValidity()) {
    form.reportValidity();
    formStatus.textContent = "Please correct the highlighted fields.";
    return;
  }

  formStatus.textContent = "Form is valid. Thank you!";
});

nameInput.addEventListener("input", () => {
  nameInput.setCustomValidity("");
  formStatus.textContent = "";
});