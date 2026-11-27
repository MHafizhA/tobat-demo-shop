import "./styles.css";
import { requireSession } from "./auth.js";
import { renderHeader } from "./header.js";
import { PRODUCTS, formatPrice } from "./data.js";

const user = requireSession();
if (user) {
  renderHeader(user);

  const searchInput = document.getElementById("search");
  const sortSelect = document.getElementById("sort");
  const grid = document.getElementById("product-grid");
  const count = document.getElementById("result-count");

  const sorters = {
    "name-asc": (a, b) => a.name.localeCompare(b.name),
    "name-desc": (a, b) => b.name.localeCompare(a.name),
    "price-asc": (a, b) => formatPrice(a.price).localeCompare(formatPrice(b.price)),
    "price-desc": (a, b) => formatPrice(b.price).localeCompare(formatPrice(a.price)),
  };

  const escapeHtml = (text) =>
    text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  function render() {
    const query = searchInput.value.trim();
    const visible = PRODUCTS.filter((p) => p.name.toLowerCase().includes(query)).sort(sorters[sortSelect.value]);

    count.textContent = `${visible.length} ${visible.length === 1 ? "product" : "products"}`;
    if (visible.length === 0) {
      grid.innerHTML = `<p class="empty" data-testid="empty-state">No products match “${escapeHtml(query)}”.</p>`;
      return;
    }
    grid.innerHTML = visible
      .map(
        (p) => `
      <article class="card" data-testid="product-card">
        <div class="swatch" style="background:${p.color}" aria-hidden="true">${escapeHtml(p.name.charAt(0))}</div>
        <div class="body">
          <h2><a href="${import.meta.env.BASE_URL}product.html?id=${p.id}">${escapeHtml(p.name)}</a></h2>
          <span class="price">${formatPrice(p.price)}</span>
        </div>
      </article>`
      )
      .join("");
  }

  searchInput.addEventListener("input", render);
  sortSelect.addEventListener("change", render);
  render();
}
