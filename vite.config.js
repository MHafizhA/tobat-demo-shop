import { resolve } from "node:path";
import { defineConfig } from "vite";

// GitHub Pages serves the site under /tobat-demo-shop/; local dev serves it at /.
export default defineConfig({
  base: process.env.GITHUB_PAGES ? "/tobat-demo-shop/" : "/",
  build: {
    rollupOptions: {
      input: {
        login: resolve(import.meta.dirname, "index.html"),
        products: resolve(import.meta.dirname, "products.html"),
        product: resolve(import.meta.dirname, "product.html"),
      },
    },
  },
});
