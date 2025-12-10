const { test, expect } = require('@playwright/test');

test.describe('Auto Complete widget tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/auto-complete');
  });

  test('Enter multiple colors and verify', async ({ page }) => {
    const colors = ['Red', 'Green', 'Blue'];
    for (const color of colors) {
      await page.fill('#autoCompleteMultipleInput', color);
      await page.waitForTimeout(2000);
      await page.keyboard.press('Enter');
    }
    const enteredColors = await page.$$eval('.auto-complete__multi-value__label', els => els.map(e => e.textContent));
    await page.waitForTimeout(2000);
    expect(enteredColors).toEqual(colors);
  });

  test('Clear all colors', async ({ page }) => {

    const colors = ['Red', 'Green', 'Blue'];
    for (const color of colors) {
      await page.fill('#autoCompleteMultipleInput', color);
      await page.waitForTimeout(2000);
      await page.keyboard.press('Enter');
    }
    await page.click('.auto-complete__clear-indicator');
    const colorsAfterClear = await page.$$eval('.auto-complete__multi-value__label', els => els.length);
    expect(colorsAfterClear).toBe(0);
  });
});
