class SelectablePage {
  constructor(page) {
    this.page = page;
    this.selectableItems = '#verticalListContainer li';
    this.selectedClass = 'active'; // The class assigned to selected items
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/selectable');
  }

  async selectItemsByText(itemsToSelect) {
    const allItems = await this.page.$$(this.selectableItems);
    for (const item of allItems) {
      const text = (await item.textContent()).trim();
      if (itemsToSelect.includes(text)) {
        await item.click();
      }
    }
  }

  async getSelectedItemsText() {
    const selectedItems = await this.page.$$(this.selectableItems + '.' + this.selectedClass);
    const texts = [];
    for (const item of selectedItems) {
      texts.push((await item.textContent()).trim());
    }
    return texts;
  }
}

module.exports = SelectablePage;
