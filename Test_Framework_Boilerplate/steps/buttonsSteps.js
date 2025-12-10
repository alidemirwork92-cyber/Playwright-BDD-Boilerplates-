const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const ButtonsPage = require('../pages/ButtonsPage');

Given('I open the Buttons page', async function () {
  this.buttonsPage = new ButtonsPage(this.page);
  await this.buttonsPage.navigate();
});

When('I double click the {string} button', async function (buttonName) {
  if (buttonName === 'Double Click Me') {
    await this.buttonsPage.doubleClick();
  }
});

Then('I should see the double click message', async function () {
  const message = await this.buttonsPage.getDoubleClickMessage();
  expect(message).toContain('You have done a double click');
});

When('I right click the {string} button', async function (buttonName) {
  if (buttonName === 'Right Click Me') {
    await this.buttonsPage.rightClick();
  }
});

Then('I should see the right click message', async function () {
  const message = await this.buttonsPage.getRightClickMessage();
  expect(message).toContain('You have done a right click');
});

When('I click the {string} button', async function (buttonName) {
  if (buttonName === 'Click Me') {
    await this.buttonsPage.singleClick();
  }
});

Then('I should see the dynamic click message', async function () {
  const message = await this.buttonsPage.getDynamicClickMessage();
  expect(message).toContain('You have done a dynamic click');
});
