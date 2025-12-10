const { test, expect } = require('@playwright/test');
const path = require('path');

test('Practice Form submission', async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');

  await page.fill('#firstName', 'Burhan');
  await page.waitForTimeout(500);
  await page.fill('#lastName', 'Erol');
  await page.waitForTimeout(500);
  await page.fill('#userEmail', 'burhan.erol@example.com');
  await page.waitForTimeout(500);
  await page.click('label[for="gender-radio-1"]'); // Male label
  await page.waitForTimeout(500);
  await page.fill('#userNumber', '1234567890');
  await page.waitForTimeout(500);

  await page.fill('#dateOfBirthInput', '10 Sep 1990');
  await page.waitForTimeout(500);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(500);

  // Subjects
  await page.fill('#subjectsInput', 'Maths');
  await page.waitForTimeout(500);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(500);
  await page.fill('#subjectsInput', 'Physics');
  await page.waitForTimeout(500);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(500);

  // Hobbies
  await page.click('label[for="hobbies-checkbox-1"]'); // Sports
  await page.waitForTimeout(500);
  await page.click('label[for="hobbies-checkbox-2"]'); // Reading
  await page.waitForTimeout(500);

  // Upload picture
  const filePath = path.resolve('C:/Users/Burhan.EROL/OneDrive - Akkodis/Desktop/Projects/example.txt');

  await page.waitForTimeout(500);
  await page.setInputFiles('#uploadPicture', filePath);
  await page.waitForTimeout(500);

  await page.fill('#currentAddress', '123 Example St, London');
  await page.waitForTimeout(500);

  // Select State and City
  await page.click('#state');
  await page.waitForTimeout(500);
  await page.click('div[id^="react-select-3-option-0"]'); // NCR
  await page.waitForTimeout(500);

  await page.click('#city');
  await page.waitForTimeout(500);
  await page.click('div[id^="react-select-4-option-0"]'); // Delhi
  await page.waitForTimeout(500);

  await page.click('#submit');

  await page.waitForTimeout(2000);
  await expect(page.locator('#example-modal-sizes-title-lg')).toHaveText('Thanks for submitting the form');

  const modalText = await page.locator('.table-responsive table').textContent();
  expect(modalText).toContain('Burhan Erol');
  expect(modalText).toContain('burhan.erol@example.com');
  expect(modalText).toContain('Male');
  expect(modalText).toContain('1234567890');
  expect(modalText).toContain('10 September,1990');
  expect(modalText).toContain('Maths, Physics');
  expect(modalText).toContain('Sports, Reading');
  expect(modalText).toContain('example.txt');
  expect(modalText).toContain('123 Example St, London');
  expect(modalText).toContain('NCR Delhi');
});
