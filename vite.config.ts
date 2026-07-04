import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  clearScreen: false,
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: "127.0.0.1",
    port: 1420,
    strictPort: true,
    watch: {
      ignored: [
        "**/target/**",
        "**/src-tauri/target/**",
        "**/*.dll",
        "**/*.exe",
        "**/*.rlib",
        "**/*.pdb",
      ],
    },
    fs: {
      strict: false,
    },
  },
});
