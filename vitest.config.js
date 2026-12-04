import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
    include: ["src/**/*.{test,spec}.{js,jsx,ts,tsx}"],
  },
  resolve: {
    alias: [
      { find: "@", replacement: path.resolve(__dirname, "./src") },
      { find: "@components", replacement: path.resolve(__dirname, "./src/components") },
      { find: "@pages", replacement: path.resolve(__dirname, "./src/pages") },
      { find: "@hooks", replacement: path.resolve(__dirname, "./src/hooks") },
      { find: "@utils", replacement: path.resolve(__dirname, "./src/utils") },
    ],
  },
});
