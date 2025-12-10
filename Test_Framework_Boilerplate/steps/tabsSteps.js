const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const TabsPage = require('../pages/TabsPage');

Given('I open the Tabs page', async function () {
  this.tabsPage = new TabsPage(this.page);
  await this.tabsPage.navigate();
});

When('I switch to the {string} tab', async function (tabName) {
  await this.tabsPage.selectTab(tabName);
});

Then('the tab content should contain {string}', async function (expectedText) {
  const content = await this.tabsPage.getTabContent();
  expect(content).toContain(expectedText);
});
