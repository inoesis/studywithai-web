const nextJest = require("next/jest");

// Set before next/jest loads next.config.ts (which checks them). Distinct fake origins,
// so a test fails if any URL is hard-coded instead of read from env.
process.env.NEXT_PUBLIC_SITE_URL = "https://site.test";
process.env.NEXT_PUBLIC_APP_URL = "https://app.test";
process.env.NEXT_PUBLIC_API_URL = "https://api.test";

const createJestConfig = nextJest({ dir: "./" });

/** @type {import('jest').Config} */
const config = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: { "^@/(.*)$": "<rootDir>/$1" },
  testPathIgnorePatterns: ["<rootDir>/node_modules/", "<rootDir>/e2e/"],
};

module.exports = createJestConfig(config);
