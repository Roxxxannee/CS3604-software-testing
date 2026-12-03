const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: '.',
  testMatch: 'reproduce.spec.ts',
  outputDir: 'test-results',
  workers: 1,
  retries: 0,
  use: {
    baseURL: process.env.ROXY_BASE_URL || 'http://127.0.0.1:4350',
    channel: process.env.ROXY_BROWSER_CHANNEL || undefined,
    screenshot: 'only-on-failure',
  },
});
