const { test, expect } = require('@playwright/test');

test('Radio Button page should allow selecting Yes and show success message', async ({ page }) => {
  await page.goto('https://demoqa.com/radio-button');

  // Click the label for 'Yes' radio button
  await page.click('label[for="yesRadio"]');

  // Wait for the success message element to appear
  await page.waitForSelector('.text-success');

  // Get the success message text
  const message = await page.textContent('.text-success');
  console.log('Success message:', message);

  // Assert the success message content
  expect(message).toContain('Yes');
});
