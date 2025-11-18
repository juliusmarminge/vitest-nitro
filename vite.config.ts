import { defineConfig, mergeConfig } from "vite";
import react from "@vitejs/plugin-react";
import { defineConfig as defineVitestConfig } from "vitest/config";
import { nitro } from "nitro/vite";
import { playwright } from "@vitest/browser-playwright";

const appConfig = defineConfig({
    server: {
        port: 3000,
    },
  plugins: [react(), nitro()],
});

const testConfig = defineVitestConfig({
  test: {
    browser: {
        enabled: true,
        provider: playwright(),
        instances: [
          { browser: "chromium" },
          // { browser: "firefox" },
          // { browser: "webkit" },
        ],
      },
  },
});

export default mergeConfig(appConfig, testConfig);