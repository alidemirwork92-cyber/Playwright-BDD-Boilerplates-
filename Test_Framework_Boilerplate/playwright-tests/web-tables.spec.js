const { test, expect } = require('@playwright/test');

test('Web Tables page should add a new record and display it', async ({ page }) => {
  await page.goto('https://demoqa.com/webtables');

  await page.click('#addNewRecordButton');

  await page.fill('#firstName', 'Jane');
  await page.fill('#lastName', 'Doe');
  await page.fill('#userEmail', 'jane.doe@example.com');
  await page.fill('#age', '30');
  await page.fill('#salary', '50000');
  await page.fill('#department', 'Engineering');

  await page.click('#submit');

  // Verify the record exists in the table
  const rows = await page.$$('.rt-tbody .rt-tr-group');
  let found = false;
  for (const row of rows) {
    const text = await row.textContent();
    if (text.includes('Jane') && text.includes('Doe')) {
      found = true;
      break;
    }
  }

  expect(found).toBe(true);
});
