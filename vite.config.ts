import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  /* Cloudflare serves from the domain root. GitHub Pages serves a project
     site from /<repo>/, so the staging build passes VITE_BASE=/bigbearsolarium/
     — without it every asset and font 404s. */
  base: process.env.VITE_BASE ?? "/",
  plugins: [react(), tailwindcss()],
  build: {
    target: "es2020",
    cssCodeSplit: false,
  },
});
