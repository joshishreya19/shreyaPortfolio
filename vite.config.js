import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves this repo from /shreyaPortfolio/. Local dev still uses "/".
// If the repo is renamed, change this to match.
const PAGES_BASE = "/shreyaPortfolio/";

// GitHub Pages has no server-side routing: a direct visit to /about would 404.
// Shipping index.html as 404.html makes Pages load the app, which then routes itself.
const spaFallback = {
  name: "spa-404-fallback",
  closeBundle() {
    const out = resolve(__dirname, "dist");
    copyFileSync(resolve(out, "index.html"), resolve(out, "404.html"));
  },
};

export default defineConfig(({ command, isPreview }) => ({
  base: command === "build" || isPreview ? PAGES_BASE : "/",
  plugins: [react(), spaFallback],
}));
