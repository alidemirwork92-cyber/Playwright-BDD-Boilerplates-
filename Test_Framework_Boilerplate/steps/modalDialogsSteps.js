const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const ModalDialogsPage = require('../pages/ModalDialogsPage');

Given('I open the Modal Dialogs page', async function () {
  this.modalDialogsPage = new ModalDialogsPage(this.page);
  await this.modalDialogsPage.navigate();
});

When('I open the small modal', async function () {
  await this.modalDialogsPage.openSmallModal();
});

When('I open the large modal', async function () {
  await this.modalDialogsPage.openLargeModal();
});

Then('I should see the small modal title {string}', async function (expectedTitle) {
  const title = await this.modalDialogsPage.getModalTitle();
  expect(title.trim()).toBe(expectedTitle);
});

Then('I should see the large modal title {string}', async function (expectedTitle) {
  const title = await this.modalDialogsPage.getModalTitle();
  expect(title.trim()).toBe(expectedTitle);
});

Then('I should see the small modal content', async function () {
  const content = await this.modalDialogsPage.getModalContent();
  expect(content.length).toBeGreaterThan(0);
});

Then('I should see the large modal content', async function () {
  const content = await this.modalDialogsPage.getModalContent();
  expect(content.length).toBeGreaterThan(0);
});
