import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  server: {
    host: "0.0.0.0",
    port: 8080,
    strictPort: true,
    hmr: {
      host: "8080-a4c7393d-a464-4953-9496-dde2d3a1c296.orchids.cloud",
      clientPort: 443,
      protocol: "wss",
    },
    headers: {
      "X-Frame-Options": "ALLOWALL",
    },
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
