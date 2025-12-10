const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const PracticeFormPage = require('../pages/PracticeFormPage');

Given('I open the Practice Form page', async function () {
  this.practiceFormPage = new PracticeFormPage(this.page);
  await this.practiceFormPage.navigate();
});

When('I fill the form with valid data', async function () {
  await this.practiceFormPage.fillFirstName('Burhan');
  await this.practiceFormPage.fillLastName('Erol');
  await this.practiceFormPage.fillEmail('burhan.erol@example.com');
  await this.practiceFormPage.selectGender('Male'); // 'Male', 'Female', 'Other'
  await this.practiceFormPage.fillMobile('1234567890');
  await this.practiceFormPage.setDateOfBirth('10 Sep 1990');
  await this.practiceFormPage.fillSubjects(['Maths', 'Physics']);
  await this.practiceFormPage.selectHobbies(['1', '2']); // '1' = Sports, '2' = Reading, '3' = Music
  await this.practiceFormPage.uploadPicture('example.txt');
  await this.practiceFormPage.fillCurrentAddress('123 Example St, London');
  await this.practiceFormPage.selectState('NCR');
  await this.practiceFormPage.selectCity('Delhi');
});

When('I submit the form', async function () {
  await this.practiceFormPage.submitForm();
});

Then('I should see the confirmation modal with submitted data', async function () {
  const title = await this.practiceFormPage.getModalTitle();
  expect(title).toBe('Thanks for submitting the form');

  const submittedData = await this.practiceFormPage.getSubmittedData();
  expect(submittedData).toContain('Burhan Erol');
  expect(submittedData).toContain('burhan.erol@example.com');
  expect(submittedData).toContain('Male');
  expect(submittedData).toContain('1234567890');
  expect(submittedData).toContain('10 September,1990');
  expect(submittedData).toContain('Maths, Physics');
  expect(submittedData).toContain('Sports, Reading');
  expect(submittedData).toContain('example.txt');
  expect(submittedData).toContain('123 Example St, London');
  expect(submittedData).toContain('NCR Delhi');

  await this.practiceFormPage.closeModal();
});
