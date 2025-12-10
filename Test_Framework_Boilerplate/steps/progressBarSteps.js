const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const ProgressBarPage = require('../pages/ProgressBarPage');

Given('I open the Progress Bar page', async function () {
  this.progressBarPage = new ProgressBarPage(this.page);
  await this.progressBarPage.navigate();
});

When('I start the progress bar', async function () {
  await this.progressBarPage.startProgress();
});

Then('the progress bar should move from 0 to 100 percent', async function () {
  let progress = 0;
  while (progress < 100) {
    progress = await this.progressBarPage.getProgressValue();
    await new Promise(r => setTimeout(r, 200)); // wait 200 ms
  }
  expect(progress).toBe(100);
});
