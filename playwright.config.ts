import { defineConfig, devices } from '@playwright/test'

// End-to-end tests run against the production build served under the
// GitHub Pages project sub-path (/taiwan-student-compass/).
// Install a browser once with: npx playwright install chromium
export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30_000,
  retries: 0,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:4173/taiwan-student-compass/', trace: 'off' },
  webServer: {
    command: 'npm run build && node scripts/serve-subpath.mjs 4173',
    url: 'http://localhost:4173/taiwan-student-compass/',
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1366, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
})
