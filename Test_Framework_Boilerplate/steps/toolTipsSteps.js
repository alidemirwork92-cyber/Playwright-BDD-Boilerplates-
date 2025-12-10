const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const ToolTipsPage = require('../pages/ToolTipsPage');

Given('I open the Tool Tips page', async function () {
  this.toolTipsPage = new ToolTipsPage(this.page);
  await this.toolTipsPage.navigate();
});

When('I hover over the {string} button', async function (buttonName) {
  // Only one button for this example, ignoring buttonName for now
  await this.toolTipsPage.hoverOnButton();
});

Then('I should see a tooltip with text {string}', async function (expectedTooltip) {
  const tooltipText = await this.toolTipsPage.getTooltipText();
  expect(tooltipText).toBe(expectedTooltip);
});
