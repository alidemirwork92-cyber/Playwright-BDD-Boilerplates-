const { test, expect } = require('@playwright/test');
const path = require('path');
const fs = require('fs');

test('Upload and Download files', async ({ page, browserName }) => {
  await page.goto('https://demoqa.com/upload-download');

 // Download file
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.click('#downloadButton'),
  ]);

  // Upload file
  const path = require('path');
  const filePath = path.resolve('C:/Users/Burhan.EROL/OneDrive - Akkodis/Desktop/Projects/example.txt');
  await page.setInputFiles('#uploadFile', filePath);
  const uploadedText = await page.textContent('#uploadedFilePath');
  expect(uploadedText).toContain('example');

  const downloadPath = path.resolve(__dirname, '../downloads', download.suggestedFilename());
  await download.saveAs(downloadPath);

  expect(fs.existsSync(downloadPath)).toBeTruthy();
});
