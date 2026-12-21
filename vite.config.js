import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" keeps every asset path relative, so the built site works on
// GitHub Pages under /space-3d-prompt-collection/ and on any other host.
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: {
    outDir: "docs",
    emptyOutDir: true
  },
  server: {
    host: "0.0.0.0",
    port: 3001
  },
  preview: {
    host: "0.0.0.0",
    port: 3001
  }
});
