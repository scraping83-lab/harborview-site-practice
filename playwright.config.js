import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 20_000,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: process.env.BASE_URL || "http://localhost:8080",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
    viewport: { width: 1280, height: 800 },
  },
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: "python3 -m http.server 8080 --directory site",
        url: "http://localhost:8080",
        reuseExistingServer: true,
      },
});
