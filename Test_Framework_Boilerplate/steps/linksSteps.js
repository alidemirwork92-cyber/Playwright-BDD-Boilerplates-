const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const LinksPage = require('../pages/LinksPage');

Given('I open the Links page', async function () {
  this.linksPage = new LinksPage(this.page);
  await this.linksPage.navigate();
});

When('I click on the {string} link', async function (linkName) {
  if (linkName === 'Home') {
    // Because this opens in a new tab, handle it with waitForEvent
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.linksPage.clickHomeLink(),
    ]);
    this.newPage = newPage;
  } else if (linkName === 'Created') {
    await this.linksPage.clickCreatedLink();
  } else if (linkName === 'No Content') {
    await this.linksPage.clickNoContentLink();
  }
});

Then('I should be navigated to the Demo QA home page', async function () {
  // The new tab opened
  await this.newPage.waitForLoadState();
  const url = this.newPage.url();
  expect(url).toBe('https://demoqa.com/');
  await this.newPage.close();
});

Then('I should see the {string} message', async function (expectedMessage) {
  const message = await this.linksPage.getLinkResponseMessage();
  expect(message).toContain(expectedMessage);
});
