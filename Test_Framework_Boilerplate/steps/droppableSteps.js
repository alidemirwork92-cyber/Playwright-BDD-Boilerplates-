const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const DroppablePage = require('../pages/DroppablePage');

Given('I open the Droppable page', async function () {
  this.droppablePage = new DroppablePage(this.page);
  await this.droppablePage.navigate();
});

When('I drag the draggable box and drop it on the drop target', async function () {
  await this.droppablePage.dragAndDrop();
});

Then('the drop target text should change to {string}', async function (expectedText) {
  const actualText = await this.droppablePage.getDropTargetText();
  expect(actualText).toBe(expectedText);
});
