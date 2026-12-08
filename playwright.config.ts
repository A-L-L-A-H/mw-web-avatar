import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  use: {
    baseURL: 'http://localhost:3001',
    headless: true,
    locale: 'en-US',
  },
  webServer: {
    command: 'bun --filter @avatar/web dev',
    url: 'http://localhost:3001',
    reuseExistingServer: false,
    timeout: 120_000,
    env: {
      CALO_API_KEY: 'e2e-local-keyless',
      CALO_GUEST_MODE: 'true',
    },
  },
});
