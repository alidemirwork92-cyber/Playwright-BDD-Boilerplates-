const { test, expect } = require('@playwright/test');

test.describe('Resizable widget tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/resizable');
  });

  test('Resize the box and verify increased size', async ({ page }) => {
    const box = await page.locator('#resizableBoxWithRestriction');
    const handle = await page.locator('#resizableBoxWithRestriction .react-resizable-handle');

    const boxBefore = await box.boundingBox();

    await handle.hover();
    await page.mouse.down();
    await page.mouse.move(boxBefore.x + boxBefore.width + 50, boxBefore.y + boxBefore.height + 30);
    await page.mouse.up();

    const boxAfter = await box.boundingBox();

    expect(boxAfter.width).toBeGreaterThan(boxBefore.width);
    expect(boxAfter.height).toBeGreaterThan(boxBefore.height);
  });
});
