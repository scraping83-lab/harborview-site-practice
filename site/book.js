const form = document.querySelector("#booking-form");
const email = document.querySelector("#email");
const errorBox = document.querySelector("#form-error");
const confirmation = document.querySelector("#confirmation");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  confirmation.hidden = true;
  errorBox.hidden = true;

  if (!email.value.includes("@")) {
    errorBox.textContent = "Enter a valid email address";
    errorBox.hidden = false;
    email.focus();
    return;
  }

  confirmation.textContent = `Request received. We will email ${email.value} within one working day.`;
  confirmation.hidden = false;
});
