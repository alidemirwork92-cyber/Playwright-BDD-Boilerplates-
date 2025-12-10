const { test, expect } = require('@playwright/test');

test.describe('Select Menu widget tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/select-menu');
  });

  test('Select an option from grouped dropdown', async ({ page }) => {
    await page.click('#withOptGroup');
    await page.fill('#react-select-2-input', 'Group 2, option 1');
    await page.keyboard.press('Enter');
    const selected = await page.textContent('.css-1uccc91-singleValue');
    expect(selected).toBe('Group 2, option 1');
  });
});
