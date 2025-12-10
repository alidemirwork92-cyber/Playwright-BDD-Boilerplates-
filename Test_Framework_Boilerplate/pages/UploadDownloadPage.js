const path = require('path');

class UploadDownloadPage {
  constructor(page) {
    this.page = page;
    this.uploadInput = '#uploadFile';
    this.uploadedFilePath = '#uploadedFilePath';
    this.downloadButton = '#downloadButton';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/upload-download');
  }

  async uploadFile(fileName) {
  const filePath = path.resolve(__dirname, '../Projects', fileName);
  await this.page.setInputFiles(this.uploadInput, filePath);
}

  async getUploadedFilePath() {
    return await this.page.textContent(this.uploadedFilePath);
  }

  async clickDownload() {
    await this.page.click(this.downloadButton);
  }
}
module.exports = UploadDownloadPage;
