import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://md-sid.github.io",
  output: "static",
  vite: {
    plugins: [tailwindcss()],
    worker: {
        format: "es",
    },
  },
});
