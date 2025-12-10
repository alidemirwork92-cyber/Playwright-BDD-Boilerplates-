const { Given, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const SortablePage = require('../pages/SortablePage');

Given('I open the Sortable page', async function () {
  this.sortablePage = new SortablePage(this.page);
  await this.sortablePage.navigate();
});

Then('the sortable list should contain the items:', async function (dataTable) {
  const expectedItems = dataTable.raw().flat();
  const actualItems = await this.sortablePage.getListItemsText();
  expect(actualItems).toEqual(expectedItems);
});
