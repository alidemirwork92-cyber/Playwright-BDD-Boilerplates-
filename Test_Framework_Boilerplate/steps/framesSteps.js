const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const FramesPage = require('../pages/FramesPage');

Given('I open the Frames page', async function () {
  this.framesPage = new FramesPage(this.page);
  await this.framesPage.navigate();
});

When('I get the title of the first frame', async function () {
  this.firstFrameText = await this.framesPage.getFirstFrameTitle();
});

Then('I should see the text {string}', async function (expectedText) {
  expect(this.firstFrameText || this.secondFrameText).toBe(expectedText);
});

When('I get the title of the second frame', async function () {
  this.secondFrameText = await this.framesPage.getSecondFrameTitle();
});
