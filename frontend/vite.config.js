import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Sends /api calls to our backend, so no CORS trouble
    proxy: { "/api": "http://localhost:5001" },
  },
});
