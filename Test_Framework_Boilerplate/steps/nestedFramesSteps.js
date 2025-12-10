const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const NestedFramesPage = require('../pages/NestedFramesPage');

Given('I open the Nested Frames page', async function () {
  this.nestedFramesPage = new NestedFramesPage(this.page);
  await this.nestedFramesPage.navigate();
});

When('I get the text from the parent frame', async function () {
  this.parentText = await this.nestedFramesPage.getParentFrameText();
});

Then('I should see the text {string}', async function (expectedText) {
  expect(this.parentText || this.childText).toBe(expectedText);
});

When('I get the text from the child frame', async function () {
  this.childText = await this.nestedFramesPage.getChildFrameText();
});
