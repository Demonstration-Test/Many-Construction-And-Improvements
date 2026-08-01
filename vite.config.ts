import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const rawBase = process.env.PUBLIC_BASE_PATH ?? "/";
const base = `/${rawBase.replace(/^\/+|\/+$/g, "")}${rawBase === "/" ? "" : "/"}`;

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    outDir: process.env.DIST_DIR ?? "dist",
    emptyOutDir: true,
  },
  test: {
    setupFiles: ["./src/test/setup.ts"],
  },
});
