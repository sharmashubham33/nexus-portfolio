import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Base "/" works on Vercel and on a root domain. If you ever deploy to a
// GitHub Pages *project* page, set base to "/<repo-name>/".
export default defineConfig({
  base: "/",
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1300,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (
              id.includes("three") ||
              id.includes("@react-three") ||
              id.includes("postprocessing")
            ) {
              return "three-vendor";
            }
            return "vendor";
          }
        },
      },
    },
  },
});
