const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const BrokenLinksImagesPage = require('../pages/BrokenLinksImagesPage');

Given('I open the Broken Links - Images page', async function () {
  this.brokenPage = new BrokenLinksImagesPage(this.page);
  await this.brokenPage.navigate();
});

When('I check the {string}', async function (elementName) {
  if (elementName === 'Valid Link') {
    this.result = await this.brokenPage.isLinkValid(this.brokenPage.validLink);
  } else if (elementName === 'Broken Link') {
    this.result = await this.brokenPage.isLinkValid(this.brokenPage.brokenLink);
  } else if (elementName === 'Valid Image') {
    this.result = await this.brokenPage.isImageLoaded(this.brokenPage.validImage);
  } else if (elementName === 'Broken Image') {
    this.result = await this.brokenPage.isImageLoaded(this.brokenPage.brokenImage);
  }
});

Then('it should be {string}', function (expectedStatus) {
  if (expectedStatus === 'valid') {
    expect(this.result).toBe(true);
  } else if (expectedStatus === 'broken') {
    expect(this.result).toBe(false);
  }
});
