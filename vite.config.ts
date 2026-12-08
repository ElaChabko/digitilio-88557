import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
// Design lab (/lab): wtyczka działa tylko w `vite dev`, build produkcyjny jej nie uruchamia.
import { labPlugin } from "./lab/vite-plugin-lab";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger(), labPlugin()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      // Design lab (tylko lab/, nieużywany przez stronę)
      "@lab": path.resolve(__dirname, "./lab"),
    },
  },
}));
