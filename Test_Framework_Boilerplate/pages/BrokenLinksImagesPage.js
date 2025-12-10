class BrokenLinksImagesPage {
  constructor(page) {
    this.page = page;
    this.validLink = 'a[href="http://demoqa.com"]';  // example selector for valid link
    this.brokenLink = 'a[href="http://the-internet.herokuapp.com/status_codes/404"]'; // example broken link selector
    this.validImage = 'img[src="/images/Toolsqa.jpg"]';  // example valid image selector
    this.brokenImage = 'img[src="/images/Toolsqa_1.jpg"]';  // example broken image selector
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/broken');
  }

  async isLinkValid(selector) {
    const href = await this.page.getAttribute(selector, 'href');
    const response = await this.page.request.get(href);
    return response.ok();
  }

  async isImageLoaded(selector) {
    return await this.page.evaluate((sel) => {
      const img = document.querySelector(sel);
      return img && img.complete && img.naturalWidth > 0;
    }, selector);
  }
}
module.exports = BrokenLinksImagesPage;
