const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const WebTablesPage = require('../pages/WebTablesPage');

Given('I open the Web Tables page', async function () {
  this.webTablesPage = new WebTablesPage(this.page);
  await this.webTablesPage.navigate();
});

When('I add a new record with valid data', async function () {
  await this.webTablesPage.clickAddButton();

  this.testUser = {
    firstName: 'Jane',
    lastName: 'Doe',
    email: 'jane.doe@example.com',
    age: 30,
    salary: 50000,
    department: 'Engineering',
  };

  await this.webTablesPage.fillForm(this.testUser);
  await this.webTablesPage.submit();
});

Then('I should see the new record displayed in the table', async function () {
  const isPresent = await this.webTablesPage.isRecordPresent(this.testUser.firstName, this.testUser.lastName);
  expect(isPresent).toBeTruthy();
});
