const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const ResizablePage = require('../pages/ResizablePage');

Given('I open the Resizable page', async function () {
  this.resizablePage = new ResizablePage(this.page);
  await this.resizablePage.navigate();
});

When('I resize the box by {int} pixels to the right and {int} pixels down', async function (xOffset, yOffset) {
  this.boxBefore = await this.resizablePage.getBoxSize();
  await this.resizablePage.resizeBox(xOffset, yOffset);
});

Then('the box size should increase accordingly', async function () {
  const boxAfter = await this.resizablePage.getBoxSize();
  expect(boxAfter.width).toBeGreaterThan(this.boxBefore.width);
  expect(boxAfter.height).toBeGreaterThan(this.boxBefore.height);
});
