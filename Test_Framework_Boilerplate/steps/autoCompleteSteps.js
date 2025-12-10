const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const AutoCompletePage = require('../pages/AutoCompletePage');

Given('I open the Auto Complete page', async function () {
  this.autoCompletePage = new AutoCompletePage(this.page);
  await this.autoCompletePage.navigate();
});

When('I enter multiple colors {string}', async function (colors) {
  await this.autoCompletePage.enterColors(colors);
});

When('I clear all colors', async function () {
  await this.autoCompletePage.clearColors();
});

Then('I should see the entered colors listed', async function () {
  const colors = await this.autoCompletePage.getEnteredColors();
  expect(colors.length).toBeGreaterThan(0);
});

Then('I should see no colors listed', async function () {
  const colors = await this.autoCompletePage.getEnteredColors();
  expect(colors.length).toBe(0);
});
