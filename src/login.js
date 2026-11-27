import "./styles.css";
import { currentUser, login } from "./auth.js";

const productsUrl = `${import.meta.env.BASE_URL}products.html`;

// Already signed in → straight to the catalog.
if (currentUser()) window.location.replace(productsUrl);

const form = document.getElementById("login-form");
const errorBox = document.getElementById("login-error");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const result = login(form.username.value, form.password.value);
  if (result.ok) {
    window.location.assign(productsUrl);
    return;
  }
  errorBox.textContent = result.error;
  errorBox.hidden = false;
});
