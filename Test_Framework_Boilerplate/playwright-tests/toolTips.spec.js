const { test, expect } = require('@playwright/test');

test.describe('Tool Tips widget tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/tool-tips');
  });

  test('Hover on button and verify tooltip', async ({ page }) => {
    await page.hover('#toolTipButton');
    const tooltipText = await page.textContent('.tooltip-inner');
    expect(tooltipText).toBe('You hovered over the Button');
  });
});
