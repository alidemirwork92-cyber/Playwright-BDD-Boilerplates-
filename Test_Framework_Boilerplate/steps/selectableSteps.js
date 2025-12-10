const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const SelectablePage = require('../pages/SelectablePage');

Given('I open the Selectable page', async function () {
  this.selectablePage = new SelectablePage(this.page);
  await this.selectablePage.navigate();
});

When('I select the items:', async function (dataTable) {
  const itemsToSelect = dataTable.raw().flat();
  await this.selectablePage.selectItemsByText(itemsToSelect);
});

Then('the selected items should be:', async function (dataTable) {
  const expectedSelectedItems = dataTable.raw().flat();
  const actualSelectedItems = await this.selectablePage.getSelectedItemsText();
  expect(actualSelectedItems).toEqual(expectedSelectedItems);
});
