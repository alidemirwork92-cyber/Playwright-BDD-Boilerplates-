const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const SelectMenuPage = require('../pages/SelectMenuPage');

Given('I open the Select Menu page', async function () {
  this.selectMenuPage = new SelectMenuPage(this.page);
  await this.selectMenuPage.navigate();
});

When('I select {string} from the grouped dropdown', async function (optionText) {
  await this.selectMenuPage.selectGroupedOption(optionText);
});

Then('the selected option should be {string}', async function (expectedOption) {
  const selected = await this.selectMenuPage.getSelectedValue();
  expect(selected).toBe(expectedOption);
});
