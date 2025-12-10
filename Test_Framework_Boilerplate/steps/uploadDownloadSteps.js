const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const UploadDownloadPage = require('../pages/UploadDownloadPage');
const fs = require('fs');
const path = require('path');

Given('I open the Upload and Download page', async function () {
  this.uploadDownloadPage = new UploadDownloadPage(this.page);
  await this.uploadDownloadPage.navigate();
});

When('I upload a file named {string}', async function (fileName) {
  await this.uploadDownloadPage.uploadFile(fileName);
});

Then('the file should be uploaded successfully', async function () {
  const uploadedText = await this.uploadDownloadPage.getUploadedFilePath();
  expect(uploadedText).toContain('example.txt');
});

When('I click on the download button', async function () {
  // Start waiting for the download before clicking
  this.download = await this.page.waitForEvent('download');
  await this.uploadDownloadPage.clickDownload();
});

Then('the file should be downloaded successfully', async function () {
  const downloadPath = path.resolve(__dirname, '../downloads');
  // Save downloaded file to downloads folder
  await this.download.saveAs(path.join(downloadPath, this.download.suggestedFilename()));
  // Check if file exists
  expect(fs.existsSync(path.join(downloadPath, this.download.suggestedFilename()))).toBe(true);
});
