const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const DatePickerPage = require('../pages/DatePickerPage');

Given('I open the Date Picker page', async function () {
  this.datePickerPage = new DatePickerPage(this.page);
  await this.datePickerPage.navigate();
});

When('I select the date {string} in the date picker', async function (dateStr) {
  await this.datePickerPage.selectDate(dateStr);
});

When('I select the date and time {string}', async function (dateTimeStr) {
  await this.datePickerPage.selectDateTime(dateTimeStr);
});

Then('the date picker input should show {string}', async function (expectedDate) {
  const value = await this.datePickerPage.getDateInputValue();
  expect(value).toBe(expectedDate);
});

Then('the date and time input should show {string}', async function (expectedDateTime) {
  const value = await this.datePickerPage.getDateTimeInputValue();
  expect(value).toBe(expectedDateTime);
});
