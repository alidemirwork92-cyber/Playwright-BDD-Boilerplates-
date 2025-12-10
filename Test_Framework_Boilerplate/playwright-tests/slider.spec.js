const { test, expect } = require('@playwright/test');

test.describe('Slider widget tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/slider');
  });

  test('Set slider value and verify', async ({ page }) => {
    const value = 75;
    await page.$eval('input[type="range"]', (slider, val) => slider.value = val, value);
    await page.$eval('input[type="range"]', slider => slider.dispatchEvent(new Event('input')));

    const sliderValue = await page.inputValue('input[type="range"]');
    expect(parseInt(sliderValue)).toBe(value);
  });
});
