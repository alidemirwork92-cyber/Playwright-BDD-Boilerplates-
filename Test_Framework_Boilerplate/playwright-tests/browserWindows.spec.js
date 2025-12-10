const { test, expect } = require('@playwright/test');

test.describe('Browser Windows tests', () => {

  test('New Tab opens with expected content', async ({ page, context }) => {
    await page.goto('https://demoqa.com/browser-windows');

    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.click('#tabButton'),
    ]);
    await newPage.waitForLoadState();

    const text = await newPage.textContent('#sampleHeading');
    expect(text).toBe('This is a sample page');

    await newPage.close();
  });

  test('New Window opens with expected content', async ({ page, context }) => {
    await page.goto('https://demoqa.com/browser-windows');

    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.click('#windowButton'),
    ]);
    await newPage.waitForLoadState();

    const text = await newPage.textContent('#sampleHeading');
    expect(text).toBe('This is a sample page');

    await newPage.close();
  });

});
