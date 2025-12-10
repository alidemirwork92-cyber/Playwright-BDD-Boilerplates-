class BrowserWindowsPage {
  constructor(page) {
    this.page = page;
    this.newTabButton = '#tabButton';
    this.newWindowButton = '#windowButton';
    this.sampleTextSelector = '#sampleHeading';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/browser-windows');
  }

  async clickNewTab() {
    await this.page.click(this.newTabButton);
  }

  async clickNewWindow() {
    await this.page.click(this.newWindowButton);
  }

  async getSampleText() {
    return await this.page.textContent(this.sampleTextSelector);
  }
}

module.exports = BrowserWindowsPage;
