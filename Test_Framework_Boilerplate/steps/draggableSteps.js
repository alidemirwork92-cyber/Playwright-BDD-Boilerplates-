const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const DraggablePage = require('../pages/DraggablePage');

Given('I open the Draggable page', async function () {
  this.draggablePage = new DraggablePage(this.page);
  await this.draggablePage.navigate();
});

When('I drag the box by {int} pixels to the right and {int} pixels down', async function (xOffset, yOffset) {
  this.positionBefore = await this.draggablePage.getBoxPosition();
  await this.draggablePage.dragBox(xOffset, yOffset);
});

Then('the box should have moved accordingly', async function () {
  const positionAfter = await this.draggablePage.getBoxPosition();
  expect(positionAfter.x).toBeGreaterThan(this.positionBefore.x);
  expect(positionAfter.y).toBeGreaterThan(this.positionBefore.y);
});
