class NestedFramesPage {
  constructor(page) {
    this.page = page;
    this.parentFrameSelector = 'iframe[srcdoc*="parent"]'; // or '#frame1' if id available
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/nestedframes');
  }

  async getParentFrameText() {
    const parentFrame = await this.page.frameLocator(this.parentFrameSelector);
    return await parentFrame.locator('body').textContent();
  }

  async getChildFrameText() {
    const parentFrame = await this.page.frameLocator(this.parentFrameSelector);
    const childFrame = parentFrame.frameLocator('iframe'); // nested iframe inside parent frame
    return await childFrame.locator('body').textContent();
  }
}

module.exports = NestedFramesPage;
