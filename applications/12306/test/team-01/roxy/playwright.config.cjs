const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: '.',
  testMatch: 'roxy.spec.ts',
  workers: 1,
  retries: 0,
  reporter: 'list',
  outputDir: 'test-results',
  use: {
    baseURL: process.env.ROXY_BASE_URL ?? 'http://127.0.0.1:4317',
    browserName: 'chromium',
    channel: process.env.ROXY_BROWSER_CHANNEL || undefined,
    screenshot: 'only-on-failure',
  },
});
