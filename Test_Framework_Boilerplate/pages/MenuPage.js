class MenuPage {
  constructor(page) {
    this.page = page;
    this.menuItems = 'ul#nav > li';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/menu');
  }

  async getMenuItemsText() {
    const items = await this.page.$$(this.menuItems);
    const texts = [];
    for (const item of items) {
      texts.push((await item.textContent()).trim());
    }
    return texts;
  }
}

module.exports = MenuPage;
