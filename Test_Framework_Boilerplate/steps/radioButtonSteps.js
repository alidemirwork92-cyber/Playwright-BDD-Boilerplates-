const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const RadioButtonPage = require('../pages/RadioButtonPage');

Given('I open the Radio Button page', async function () {
  this.radioButtonPage = new RadioButtonPage(this.page);
  await this.radioButtonPage.navigate();
});

When('I select the {string} radio button', async function (option) {
  await this.radioButtonPage.selectRadio(option);
});

Then('I should see the success message displayed', async function () {
  const message = await this.radioButtonPage.getSuccessMessage();
  expect(message).toContain('You have selected');
});
