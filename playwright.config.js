// Playwright configuration for the smoke tests.
//
// By default the tests run against index.html as it is committed, served from
// this folder by python3's http.server, so a push that breaks the page fails
// before the change is published. Set BASE_URL to run the same tests against
// another copy (for example the live site):
//
//   BASE_URL=https://seif-elsharkawy.github.io/veraform/ npx playwright test
//
const { defineConfig, devices } = require('@playwright/test');

const PORT = 4173;
const localURL = `http://127.0.0.1:${PORT}`;
const baseURL = process.env.BASE_URL || localURL;

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : [['list']],
  use: {
    baseURL,
    viewport: { width: 1280, height: 900 },
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  // The page is one static file; anything that can serve a folder will do.
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: `python3 -m http.server ${PORT}`,
        url: `${localURL}/index.html`,
        reuseExistingServer: !process.env.CI,
        timeout: 30_000,
      },
});
