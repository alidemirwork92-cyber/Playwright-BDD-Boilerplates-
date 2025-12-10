const { test, expect } = require('@playwright/test');

test('Links page - validate navigation and messages', async ({ page, context }) => {
  await page.goto('https://demoqa.com/links');

  // Home link opens new tab
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.click('#simpleLink'),
  ]);
  await newPage.waitForLoadState();
  expect(newPage.url()).toBe('https://demoqa.com/');
  await newPage.close();

  // Created link
  await page.click('#created');
  const createdMsg = await page.textContent('#linkResponse');
  expect(createdMsg).toContain('Created');

  // No Content link
  await page.click('#no-content');
  const noContentMsg = await page.textContent('#linkResponse');
  expect(noContentMsg).toContain('Link has responded with staus 201 and status text Created');
});
