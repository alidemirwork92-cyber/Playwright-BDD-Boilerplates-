const { test, expect } = require('@playwright/test');

test.describe('Nested Frames tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/nestedframes');
  });

  test('Get text from parent frame', async ({ page }) => {
    const parentFrame = page.frameLocator('#frame1');
    const text = await parentFrame.locator('body').textContent();
    expect(text.trim()).toContain('Parent frame');
  });

  test('Get text from child frame', async ({ page }) => {
    const parentFrame = page.frameLocator('#frame1');
    const childFrame = parentFrame.frameLocator('iframe');
    const text = await childFrame.locator('body').textContent();
    expect(text.trim()).toBe('Child Iframe');
  });
});
