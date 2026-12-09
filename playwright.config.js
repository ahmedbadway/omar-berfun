import { defineConfig, devices } from '@playwright/test'

// Tests run against the production build (same as GitHub Pages), under the Vite base path.
const PORT = 4173
const BASE = `http://localhost:${PORT}/omar-berfun/`

// In cloud sessions Chromium is pre-installed; CHROME_PATH points to it.
const chromium = process.env.CHROME_PATH ? { launchOptions: { executablePath: process.env.CHROME_PATH } } : {}

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'list',
  use: {
    baseURL: BASE,
    trace: 'on-first-retry',
  },

  webServer: {
    command: `npm run build && npx vite preview --port ${PORT} --strictPort`,
    url: BASE,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], ...chromium } },
    { name: 'Mobile Chrome', use: { ...devices['Pixel 5'], ...chromium } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
})
