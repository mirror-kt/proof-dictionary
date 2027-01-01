import path from "node:path";
import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { dictionary } from "./plugins/dictionary.ts";

export default defineConfig({
  plugins: [react(), tailwindcss(), dictionary(), cloudflare()],
  resolve: { alias: { "@": path.resolve("src") } },
  build: { rollupOptions: { input: ["index.html", "editor.html"] } },
});
