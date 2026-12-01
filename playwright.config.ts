import { defineConfig, devices } from "@playwright/test";
import { loadEnvConfig } from "@next/env";

// Same .env files Next reads, so the tests expect whatever origins the build used.
loadEnvConfig(process.cwd());
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;
if (!SITE_URL) throw new Error("NEXT_PUBLIC_SITE_URL is not set (see .env.example)");

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? "github" : "html",
  timeout: 120_000,
  use: {
    baseURL: SITE_URL,
    trace: "on-first-retry",
    navigationTimeout: 90_000,
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: process.env.CI ? "npm start" : "npm run dev",
    url: SITE_URL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
