import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    include: ["src/**/*.test.{ts,tsx}"],
    environment: "jsdom",
    // Node >= 25 defines its own (empty, file-backed) localStorage/sessionStorage
    // globals. Vitest won't overwrite globals that already exist, so jsdom's
    // Storage would be hidden. Disable Node's Web Storage in test workers.
    execArgv: ["--no-experimental-webstorage"],
    environmentOptions: {
      jsdom: {
        url: "http://localhost/",
      },
    },
  },
});
