// playwright.config.js
/** @type {import('@playwright/test').PlaywrightTestConfig} */
const config = {
  testDir: './playwright-tests',
  use: {
    headless: false,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
  },
  timeout: 60000,

  // 👇 Add this section for the HTML report
  reporter: [['html', { outputFolder: 'playwright-report', open: 'on-end' }]],
};

module.exports = config;
