const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const SliderPage = require('../pages/SliderPage');

Given('I open the Slider page', async function () {
  this.sliderPage = new SliderPage(this.page);
  await this.sliderPage.navigate();
});

When('I set the slider value to {int}', async function (value) {
  await this.sliderPage.setSliderValue(value);
});

Then('the slider value should be {int}', async function (expectedValue) {
  const actualValue = await this.sliderPage.getSliderValue();
  expect(parseInt(actualValue)).toBe(expectedValue);
});
