import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  build: {
    sourcemap: true, // Enable source maps
  },
  server: {
    proxy: {
      "/api": "http://localhost:3009/",
    },
    port: 3000,
  },
  plugins: [react()],
});