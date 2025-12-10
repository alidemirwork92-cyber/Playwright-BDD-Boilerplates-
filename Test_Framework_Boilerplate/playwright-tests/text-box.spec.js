const { test, expect } = require('@playwright/test');

test('Text Box page should load and accept input', async ({ page }) => {
  await page.goto('https://demoqa.com/text-box');

  await page.fill('#userName', 'John Doe');
  await page.fill('#userEmail', 'john@example.com');
  await page.fill('#currentAddress', '123 Street');
  await page.fill('#permanentAddress', '456 Avenue');
  await page.click('#submit');

  const outputVisible = await page.isVisible('#output');
  expect(outputVisible).toBeTruthy();
});
