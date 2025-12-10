const { test, expect } = require('@playwright/test');

test.describe('Selectable widget tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/selectable');
  });

  test('Select multiple items and verify selection', async ({ page }) => {
    const itemsToSelect = ['Cras justo odio', 'Morbi leo risus', 'Porta ac consectetur ac'];

    for (const itemText of itemsToSelect) {
      const item = page.locator(`#verticalListContainer li`, { hasText: itemText });
      await item.click();
    }

    const selectedItems = await page.$$eval(
      '#verticalListContainer li.active',
      els => els.map(el => el.textContent.trim())
    );
    expect(selectedItems).toEqual(itemsToSelect);
  });
});
