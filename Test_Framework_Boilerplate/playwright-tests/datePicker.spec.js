const { test, expect } = require('@playwright/test');

test.describe('Date Picker widget tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/date-picker');
  });

  test('Select a date', async ({ page }) => {
    const date = '10/25/2025';
    await page.fill('#datePickerMonthYearInput', '');
    await page.type('#datePickerMonthYearInput', date);
    await page.keyboard.press('Enter');

    const value = await page.inputValue('#datePickerMonthYearInput');
    expect(value).toBe(date);
  });

  test('Select a date and time', async ({ page }) => {
    const dateTime = '10/25/2025 12:30 PM';
    await page.fill('#dateAndTimePickerInput', '');
    await page.type('#dateAndTimePickerInput', dateTime);
    await page.keyboard.press('Enter');

    const value = await page.inputValue('#dateAndTimePickerInput');
    expect(value).toBe('October 25, 2025 12:30 PM');
  });
});
