import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The renderer uses a relative base path: packaged Electron loads dist/index.html via file://.
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    assetsInlineLimit: 0,
  },
  server: {
    port: 5273,
    strictPort: true,
  },
});
