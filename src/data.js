// Fixed catalog — deterministic on every load so visual comparisons stay stable.
export const PRODUCTS = [
  { id: 1, name: "Canvas Backpack", price: 49.0, color: "#2f6f4e", description: "A 20 L everyday backpack with a padded laptop sleeve and two side pockets." },
  { id: 2, name: "Trail Water Bottle", price: 15.99, color: "#2b5d8a", description: "Insulated 750 ml stainless-steel bottle that keeps drinks cold for 24 hours." },
  { id: 3, name: "Wireless Headphones", price: 129.0, color: "#5b3f8c", description: "Over-ear headphones with active noise cancelling and 30 hours of battery." },
  { id: 4, name: "Cotton T-Shirt", price: 19.5, color: "#a4472f", description: "Soft crew-neck t-shirt made from 100% organic cotton." },
  { id: 5, name: "Desk Lamp", price: 34.75, color: "#b08a1e", description: "Adjustable LED desk lamp with three color temperatures." },
  { id: 6, name: "Notebook Set", price: 9.99, color: "#3d6b6b", description: "Pack of three A5 dotted notebooks with lay-flat binding." },
  { id: 7, name: "Running Shoes", price: 89.9, color: "#8a2b4b", description: "Lightweight running shoes with breathable mesh and cushioned soles." },
  { id: 8, name: "Ceramic Mug", price: 12.0, color: "#6b5a3d", description: "350 ml matte ceramic mug, dishwasher safe." },
];

// Demo accounts. The password is shown on the login page on purpose — this is a test shop.
export const ACCOUNTS = {
  qa_user: { password: "Demo123!", locked: false, displayName: "QA User" },
  locked_user: { password: "Demo123!", locked: true, displayName: "Locked User" },
};

export function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}
