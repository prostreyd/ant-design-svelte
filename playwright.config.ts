import { defineConfig, devices } from '@playwright/test';

// E2E_PORT: a run of its own, next to another one (a second working copy, the library and the site together).
const port = Number(process.env.E2E_PORT ?? 4174);

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // The second run only tells an unstable test ("flaky") from a broken one: both make the CI red.
  retries: process.env.CI ? 1 : 0,
  failOnFlakyTests: !!process.env.CI,
  // Limits, not pauses: a test goes on as soon as it can. They are well above what a test needs, so that a busy machine does not turn a
  // right one red.
  timeout: 90_000,
  expect: { timeout: 15_000 },
  reporter: [['list']],
  use: {
    baseURL: `http://localhost:${port}`,
    trace: 'retain-on-failure'
  },
  // Every test runs in all three engines. A file named `*.chromium.spec.ts` is for something only Chromium can do
  // (the Chrome DevTools Protocol) and is left out of the other two.
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] }, testIgnore: '**/*.chromium.spec.ts' },
    { name: 'webkit', use: { ...devices['Desktop Safari'] }, testIgnore: '**/*.chromium.spec.ts' }
  ],
  // The stands are built once and served as files (vite.stands.config.ts), in development mode, so the library reports its mistakes.
  // A server that already runs on the port is not used, because it may serve an older build or another working copy: the run
  // stops and says that the port is taken. E2E_REUSE=1 uses it on purpose, for example the development server while a stand is
  // being written (`npx vite --config vite.e2e.config.ts`).
  webServer: {
    command: 'npx vite build --config vite.stands.config.ts --mode development && npx vite preview --config vite.stands.config.ts',
    url: `http://localhost:${port}`,
    env: { NODE_ENV: 'development', E2E_PORT: String(port) },
    reuseExistingServer: process.env.E2E_REUSE === '1',
    timeout: 120_000
  }
});
