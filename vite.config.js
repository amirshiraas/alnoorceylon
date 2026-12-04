import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const root = fileURLToPath(new URL(".", import.meta.url));
const pages = [
  "index.html",
  "home.html",
  "about.html",
  "project.html",
  "water-well.html",
  "housing.html",
  "orphanage.html",
  "cows.html",
  "medical.html",
  "education.html",
  "mosques.html",
  "social.html",
];

export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        pages.map((page) => [page.replace(".html", ""), resolve(root, page)]),
      ),
    },
  },
});
