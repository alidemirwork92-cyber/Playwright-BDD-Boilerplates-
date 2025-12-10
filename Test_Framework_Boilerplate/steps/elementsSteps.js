const { Given, When, Then } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const TextBoxPage = require('../pages/textBoxPage');

let browser, page, context, textBoxPage;

Given('I am on the text box page', async function () {
  browser = await chromium.launch();
  context = await browser.newContext();
  page = await context.newPage();
  textBoxPage = new TextBoxPage(page);
  await textBoxPage.navigate();
});

When('I fill the form with valid data', async function () {
  await textBoxPage.fillForm('John Doe', 'john@example.com', '123 Street', '456 Avenue');
});

Then('I should see the submitted output', async function () {
  const isVisible = await textBoxPage.isOutputVisible();
  if (!isVisible) {
    throw new Error('Output is not visible');
  }
  await browser.close();
});
