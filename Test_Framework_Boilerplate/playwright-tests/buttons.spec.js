const { test, expect } = require('@playwright/test');

test('Buttons page double, right, and single click actions', async ({ page }) => {
  await page.goto('https://demoqa.com/buttons');

  await page.dblclick('#doubleClickBtn');
  const doubleClickMsg = await page.textContent('#doubleClickMessage');
  expect(doubleClickMsg).toContain('You have done a double click');

  await page.click('#rightClickBtn', { button: 'right' });
  const rightClickMsg = await page.textContent('#rightClickMessage');
  expect(rightClickMsg).toContain('You have done a right click');

  await page.click('div:nth-of-type(3) button');
  const dynamicClickMsg = await page.textContent('#dynamicClickMessage');
  expect(dynamicClickMsg).toContain('You have done a dynamic click');
});
