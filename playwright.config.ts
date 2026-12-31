import { defineConfig, devices } from "@playwright/test";

// End-to-end tests run against the production build: `npm run build` first. See e2e/README.md.
const PORT = 3100;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  timeout: 90_000,
  reporter: "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    // The installed Google Chrome, so no browser has to be downloaded.
    ...devices["Desktop Chrome"],
    channel: "chrome",
    viewport: { width: 360, height: 740 },
    trace: "retain-on-failure",
  },
  webServer: {
    command: `npm run start -- -p ${PORT}`,
    url: `http://localhost:${PORT}/en`,
    reuseExistingServer: false,
  },
});
