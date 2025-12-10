const { test, expect } = require('@playwright/test');

test.describe('Sortable widget tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/sortable');
  });

  test('Verify sortable list items', async ({ page }) => {
   await page.locator('#demo-tab-list').click();
  await page.waitForSelector('#demo-tabpane-list');

  // Get the list items
  const items = await page.locator('#demo-tabpane-list .list-group-item').allTextContents();

  expect(items).toEqual([
    'One',
    'Two',
    'Three',
    'Four',
    'Five',
    'Six',
  ]);
  });
});