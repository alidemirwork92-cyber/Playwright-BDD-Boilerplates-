class LinksPage {
  constructor(page) {
    this.page = page;
    this.homeLink = '#simpleLink';
    this.createdLink = '#created';
    this.noContentLink = '#no-content';
    this.linkResponseMessage = '#linkResponse';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/links');
  }

  async clickHomeLink() {
    await this.page.click(this.homeLink);
  }

  async clickCreatedLink() {
    await this.page.click(this.createdLink);
  }

  async clickNoContentLink() {
    await this.page.click(this.noContentLink);
  }

  async getLinkResponseMessage() {
    return await this.page.textContent(this.linkResponseMessage);
  }
}
module.exports = LinksPage;
