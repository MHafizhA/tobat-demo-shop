import { logout } from "./auth.js";

// Shared top bar for pages behind login: shop name, signed-in user, Log out.
export function renderHeader(user) {
  const header = document.createElement("header");
  header.className = "topbar";
  header.innerHTML = `
    <a class="brand" href="${import.meta.env.BASE_URL}products.html">Tobat Demo Shop</a>
    <div class="user">
      <span data-testid="current-user">Signed in as ${user.displayName}</span>
      <button type="button" class="secondary" id="logout-button">Log out</button>
    </div>`;
  document.body.prepend(header);
  header.querySelector("#logout-button").addEventListener("click", () => {
    logout();
    window.location.assign(`${import.meta.env.BASE_URL}index.html`);
  });
}
