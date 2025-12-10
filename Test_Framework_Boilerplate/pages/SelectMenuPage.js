class SelectMenuPage {
  constructor(page) {
    this.page = page;
    this.groupedSelect = '#react-select-2-input';
    this.selectedValue = '.css-1uccc91-singleValue';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/select-menu');
  }

  async selectGroupedOption(optionText) {
    await this.page.click('#withOptGroup'); // Click the grouped select dropdown
    await this.page.fill(this.groupedSelect, optionText);
    await this.page.keyboard.press('Enter');
  }

  async getSelectedValue() {
    return await this.page.textContent(this.selectedValue);
  }
}

module.exports = SelectMenuPage;
