import { defineConfig } from "vite";

export default defineConfig({
  root: ".",
  server: {
    port: parseInt(process.env.VITE_PORT || "5173"),
    host: process.env.VITE_HOST || "localhost",
    open: true,
    strictPort: false,
    hmr: {
      host: "localhost",
      port: 5173,
    },
  },
  build: {
    outDir: "dist",
    minify: "terser",
    sourcemap: false,
    rollupOptions: {
      input: "/index.html",
    },
  },
  preview: {
    port: 4173,
    host: "localhost",
  },
});
