const { test, expect } = require('@playwright/test');

test.describe('Progress Bar widget tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/progress-bar');
  });

  test('Start progress bar and wait for it to complete', async ({ page }) => {
    await page.click('#startStopButton');

    let progress = 0;
    while (progress < 100) {
      const style = await page.getAttribute('#progressBar > div', 'style');
      const match = style.match(/width:\s*(\d+)%/);
      progress = match ? parseInt(match[1]) : 0;
      await page.waitForTimeout(200);
    }

    expect(progress).toBe(100);
  });
});
