const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: '.',
  testMatch: 'reproduce.spec.ts',
  workers: 1,
  retries: 0,
  reporter: 'list',
  outputDir: process.env.TEAM01_RESULTS || 'test-results',
  use: {
    baseURL: process.env.TEAM01_BASE_URL ?? 'http://127.0.0.1:4373',
    browserName: 'chromium',
    channel: process.env.TEAM01_BROWSER_CHANNEL || undefined,
    screenshot: 'only-on-failure',
  },
});
