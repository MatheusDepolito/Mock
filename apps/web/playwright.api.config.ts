import { defineConfig, devices } from '@playwright/test';

/**
 * Smoke test against the real API (`nx e2e:api web`). It starts nothing: the
 * API must already answer on port 3333 and the web on port 3000, started with
 * `WEB_API_BASE_URL=http://localhost:3333`.
 */
export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e-api.ts',
  outputDir: '../../tmp/playwright/web-api',
  forbidOnly: true,
  retries: 0,
  reporter: 'list',
  // `localhost`, not 127.0.0.1: it is the origin the API allows by CORS.
  use: { baseURL: 'http://localhost:3000' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
