const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const AlertsPage = require('../pages/AlertsPage');

Given('I open the Alerts page', async function () {
  this.alertsPage = new AlertsPage(this.page);
  await this.alertsPage.navigate();
});

When('I click on the {string} button', async function (buttonName) {
  switch (buttonName) {
    case 'Alert':
      this.page.once('dialog', async dialog => {
        expect(dialog.message()).toBe('You clicked a button');
        await dialog.accept();
      });
      await this.alertsPage.clickAlertButton();
      break;
    case 'Timer Alert':
      this.page.once('dialog', async dialog => {
        expect(dialog.message()).toBe('This alert appeared after 5 seconds');
        await dialog.accept();
      });
      await this.alertsPage.clickTimerAlertButton();
      break;
    case 'Confirm Box':
      this.page.once('dialog', async dialog => {
        this._dialog = dialog; // save dialog reference for later accept/dismiss
      });
      await this.alertsPage.clickConfirmButton();
      break;
    case 'Prompt Box':
      this.page.once('dialog', async dialog => {
        this._dialog = dialog;
      });
      await this.alertsPage.clickPromptButton();
      break;
    default:
      throw new Error(`Unknown button: ${buttonName}`);
  }
});

When('I accept the alert', async function () {
  await this._dialog.accept();
});

When('I dismiss the alert', async function () {
  await this._dialog.dismiss();
});

When('I click on the {string} button and accept it', async function (buttonName) {
  this.page.once('dialog', async dialog => {
    expect(dialog.message()).toBe('You selected Ok');
    await dialog.accept();
  });
  if (buttonName === 'Confirm Box') {
    await this.alertsPage.clickConfirmButton();
  }
});

When('I click on the {string} button and dismiss it', async function (buttonName) {
  this.page.once('dialog', async dialog => {
    expect(dialog.message()).toBe('You selected Cancel');
    await dialog.dismiss();
  });
  if (buttonName === 'Confirm Box') {
    await this.alertsPage.clickConfirmButton();
  }
});

When('I click on the {string} button and enter {string}', async function (buttonName, inputText) {
  this.page.once('dialog', async dialog => {
    expect(dialog.type()).toBe('prompt');
    await dialog.accept(inputText);
  });
  if (buttonName === 'Prompt Box') {
    await this.alertsPage.clickPromptButton();
  }
});

Then('I should see the confirmation result text {string}', async function (expectedText) {
  const result = await this.alertsPage.getConfirmResult();
  expect(result.trim()).toBe(expectedText);
});

Then('I should see the prompt result text {string}', async function (expectedText) {
  const result = await this.alertsPage.getPromptResult();
  expect(result.trim()).toBe(expectedText);
});
