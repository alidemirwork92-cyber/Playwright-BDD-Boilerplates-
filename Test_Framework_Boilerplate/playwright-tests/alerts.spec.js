const { test, expect } = require('@playwright/test');

test.describe('Alerts tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/alerts');
  });

  test('Simple alert displays correct text', async ({ page }) => {
    page.once('dialog', async dialog => {
      expect(dialog.message()).toBe('You clicked a button');
      await dialog.accept();
    });
    await page.click('#alertButton');
  });

  test('Timer alert displays after 5 seconds', async ({ page }) => {
    page.once('dialog', async dialog => {
      expect(dialog.message()).toBe('This alert appeared after 5 seconds');
      await dialog.accept();
    });
    await page.click('#timerAlertButton');
    // Wait for alert to appear (Playwright waits automatically)
  });

  test('Confirm box accept shows correct message', async ({ page }) => {
    page.once('dialog', async dialog => {
      expect(dialog.message()).toBe('Do you confirm action?');
      await dialog.accept();
    });
    await page.click('#confirmButton');
    const result = await page.textContent('#confirmResult');
    expect(result.trim()).toBe('You selected Ok');
  });

  test('Confirm box dismiss shows correct message', async ({ page }) => {
    page.once('dialog', async dialog => {
      expect(dialog.message()).toBe('Do you confirm action?');
      await dialog.dismiss();
    });
    await page.click('#confirmButton');
    const result = await page.textContent('#confirmResult');
    expect(result.trim()).toBe('You selected Cancel');
  });

  test('Prompt box input shows correct message', async ({ page }) => {
    const inputText = 'Playwright';
    page.once('dialog', async dialog => {
      expect(dialog.type()).toBe('prompt');
      await dialog.accept(inputText);
    });
    await page.click('#promtButton');
    const result = await page.textContent('#promptResult');
    expect(result.trim()).toBe(`You entered ${inputText}`);
  });
});
