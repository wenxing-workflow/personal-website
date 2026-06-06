import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// SPA with client-side routing (react-router). Vite's dev server already
// falls back to index.html for unknown routes, so /projects, /others,
// /contacts work on direct load and refresh.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, open: true },
  // .glb is served from /public; no special asset handling needed.
});
