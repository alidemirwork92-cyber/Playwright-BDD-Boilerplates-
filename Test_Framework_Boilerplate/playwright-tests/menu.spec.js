const { test, expect } = require('@playwright/test');

test.describe('Menu widget tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/menu');
  });

  test('Verify main menu items', async ({ page }) => {
    const items = await page.$$eval('ul#nav > li > a', els => els.map(e => e.textContent.trim()));
    expect(items).toEqual(expect.arrayContaining(['Main Item 1', 'Main Item 2', 'Main Item 3']));
  });
});
