import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.{js,mjs}"],
    globalSetup: ["./tests/global-setup.mjs"],
    testTimeout: 30_000,
    hookTimeout: 60_000,
  },
});
