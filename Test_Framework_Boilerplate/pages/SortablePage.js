class SortablePage {
  constructor(page) {
    this.page = page;
    this.sortableListItems = '#sortable > li';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/sortable');
  }

  async getListItemsText() {
    const items = await this.page.$$(this.sortableListItems);
    const texts = [];
    for (const item of items) {
      texts.push((await item.textContent()).trim());
    }
    return texts;
  }
}

module.exports = SortablePage;
