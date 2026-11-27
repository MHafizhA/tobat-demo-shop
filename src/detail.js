import "./styles.css";
import { requireSession } from "./auth.js";
import { renderHeader } from "./header.js";
import { PRODUCTS, formatPrice } from "./data.js";

const user = requireSession();
if (user) {
  renderHeader(user);
  const target = document.getElementById("product-detail");
  const id = Number(new URLSearchParams(window.location.search).get("id"));
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    document.title = "Tobat Demo Shop — Product not found";
    target.innerHTML = `<p class="empty" role="alert">Product not found. It may have been removed.</p>`;
  } else {
    document.title = `Tobat Demo Shop — ${product.name}`;
    target.innerHTML = `
      <article class="detail">
        <div class="swatch" style="background:${product.color}" aria-hidden="true">${product.name.charAt(0)}</div>
        <div>
          <h1>${product.name}</h1>
          <p class="price" data-testid="product-price">${formatPrice(product.price)}</p>
          <p>${product.description}</p>
        </div>
      </article>`;
  }
}
