import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
// Builds into the app's public folder; Frappe serves it at /assets/rukman_classes/dashboard/.
export default defineConfig({
  plugins: [vue()],
  base: "/assets/rukman_classes/dashboard/",
  build: {
    outDir: "../rukman_classes/public/dashboard",
    emptyOutDir: true,
    manifest: true,
    rollupOptions: { input: "src/main.js" },
  },
});
