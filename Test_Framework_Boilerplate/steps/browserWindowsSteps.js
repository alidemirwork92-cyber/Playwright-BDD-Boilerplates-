const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const BrowserWindowsPage = require('../pages/BrowserWindowsPage');

Given('I open the Browser Windows page', async function () {
  this.browserWindowsPage = new BrowserWindowsPage(this.page);
  await this.browserWindowsPage.navigate();
});

When('I click on the New Tab button', async function () {
  const [newPage] = await Promise.all([
    this.context.waitForEvent('page'),
    this.browserWindowsPage.clickNewTab(),
  ]);
  this.newPage = newPage;
  await newPage.waitForLoadState();
});

Then('I should see the new tab with the expected content', async function () {
  const text = await this.newPage.textContent('#sampleHeading');
  expect(text).toBe('This is a sample page');
  await this.newPage.close();
});

When('I click on the New Window button', async function () {
  const [newPage] = await Promise.all([
    this.context.waitForEvent('page'),
    this.browserWindowsPage.clickNewWindow(),
  ]);
  this.newPage = newPage;
  await newPage.waitForLoadState();
});

Then('I should see the new window with the expected content', async function () {
  const text = await this.newPage.textContent('#sampleHeading');
  expect(text).toBe('This is a sample page');
  await this.newPage.close();
});
