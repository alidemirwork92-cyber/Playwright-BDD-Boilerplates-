const { test, expect } = require('@playwright/test');

test.describe('Droppable widget tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/droppable');
  });

  test('Drag and drop the box and verify drop', async ({ page }) => {
    const draggable = page.locator('#draggable');
    const droppable = page.getByRole('tabpanel', { name: 'Simple' }).locator('#droppable');

    const draggableBox = await draggable.boundingBox();
    const droppableBox = await droppable.boundingBox();

    await page.mouse.move(
      draggableBox.x + draggableBox.width / 2,
      draggableBox.y + draggableBox.height / 2
    );
    await page.mouse.down();
    await page.mouse.move(
      droppableBox.x + droppableBox.width / 2,
      droppableBox.y + droppableBox.height / 2,
      { steps: 10 }
    );
    await page.mouse.up();
    await page.waitForTimeout(2000);
    await expect(droppable).toHaveText('Dropped!');
  });
});
