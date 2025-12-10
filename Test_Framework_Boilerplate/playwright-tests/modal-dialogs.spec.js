const { test, expect } = require('@playwright/test');

test.describe('Modal Dialogs tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/modal-dialogs');
  });

  test('Open and verify small modal', async ({ page }) => {
    await page.click('#showSmallModal');
    const title = await page.locator('.modal-title').textContent();
    const content = await page.locator('.modal-body').textContent();
    expect(title.trim()).toBe('Small Modal');
    expect(content.length).toBeGreaterThan(0);
    await page.click('.modal-footer button'); // close modal
  });

  test('Open and verify large modal', async ({ page }) => {
    await page.click('#showLargeModal');
    const title = await page.locator('.modal-title').textContent();
    const content = await page.locator('.modal-body').textContent();
    expect(title.trim()).toBe('Large Modal');
    expect(content.length).toBeGreaterThan(0);
    await page.click('.modal-footer button'); // close modal
  });
});
