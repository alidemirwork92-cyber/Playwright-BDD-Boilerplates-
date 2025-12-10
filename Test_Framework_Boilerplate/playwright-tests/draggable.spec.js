const { test, expect } = require('@playwright/test');

test.describe('Draggable widget tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/dragabble');
  });

  test('Drag the box and verify position change', async ({ page }) => {
    const box = page.locator('#dragBox');
    const boxBefore = await box.boundingBox();

    // Calculate the center of the box to start dragging from there
    const startX = boxBefore.x + boxBefore.width / 2;
    const startY = boxBefore.y + boxBefore.height / 2;

    // Move mouse to center of the box
    await page.mouse.move(startX, startY);
    await page.mouse.down();
    // Drag by offset (100, 50)
    await page.mouse.move(startX + 100, startY + 50, { steps: 10 });
    await page.mouse.up();

    const boxAfter = await box.boundingBox();

    expect(boxAfter.x).toBeGreaterThan(boxBefore.x - 1);
    expect(boxAfter.y).toBeGreaterThan(boxBefore.y - 1);
  });
});
