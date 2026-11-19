import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './qa',
  testMatch: /.*\.spec\.ts/,
  timeout: 120000,
  fullyParallel: false,
  workers: 1,
  use: {
    baseURL: 'http://localhost:3001',
    channel: 'chrome',
    screenshot: 'off',
    video: 'off',
  },
  webServer: {
    command: 'npm run dev -- -p 3001',
    url: 'http://localhost:3001',
    reuseExistingServer: true,
    timeout: 120000,
  },
});
