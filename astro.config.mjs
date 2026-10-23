import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://md-sid.github.io",
  output: "static",

  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;

        return ![
          "/404",
          "/404/",
          "/404.html",
          "/assistant-knowledge.json",
        ].includes(path);
      },
    }),
  ],
  
  vite: {
    plugins: [tailwindcss()],
    worker: {
        format: "es",
    },
  },
});
