import { defineConfig, devices } from '@playwright/test';
import { API_ORIGIN, WEB_ORIGIN, WEB_PORT } from './e2e/environment';

/**
 * Offline browser smoke tests (ADR 011, D6): the suite starts the standalone
 * build itself and needs neither the API nor Docker. Run with `nx e2e web`.
 */
export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e.ts',
  outputDir: '../../tmp/playwright/web',
  forbidOnly: true,
  retries: 0,
  reporter: 'list',
  use: { baseURL: WEB_ORIGIN },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command:
      'node scripts/copy-standalone-static.mjs && node .next/standalone/apps/web/server.js',
    url: `${WEB_ORIGIN}/customer`,
    reuseExistingServer: false,
    // Merged over the current environment: these values always win.
    env: {
      NODE_ENV: 'production',
      HOSTNAME: '127.0.0.1',
      PORT: String(WEB_PORT),
      WEB_API_BASE_URL: API_ORIGIN,
    },
  },
});
