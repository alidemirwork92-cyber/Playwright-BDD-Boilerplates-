const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const AccordionPage = require('../pages/AccordionPage');

Given('I open the Accordion page', async function () {
  this.accordionPage = new AccordionPage(this.page);
  await this.accordionPage.navigate();
});

When('I expand the first section', async function () {
  await this.accordionPage.expandSection(0);
});

When('I expand the second section', async function () {
  await this.accordionPage.expandSection(1);
});

When('I expand the third section', async function () {
  await this.accordionPage.expandSection(2);
});

Then('I should see the content of the first section', async function () {
  const content = await this.accordionPage.getSectionContent(0);
  expect(content.length).toBeGreaterThan(0);
});

Then('I should see the content of the second section', async function () {
  const content = await this.accordionPage.getSectionContent(1);
  expect(content.length).toBeGreaterThan(0);
});

Then('I should see the content of the third section', async function () {
  const content = await this.accordionPage.getSectionContent(2);
  expect(content.length).toBeGreaterThan(0);
});
