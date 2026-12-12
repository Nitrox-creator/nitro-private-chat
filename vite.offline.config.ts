import { defineConfig } from "vite";

export default defineConfig({
  root: "offline",
  base: "./",
  build: {
    outDir: "../offline-dist",
    emptyOutDir: true,
    rollupOptions: {
      input: "index.html",
    },
  },
});
