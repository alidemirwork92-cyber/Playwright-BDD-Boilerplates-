class AutoCompletePage {
  constructor(page) {
    this.page = page;
    this.multiInput = '#autoCompleteMultipleInput';
    this.colorTags = '.auto-complete__multi-value__label';
    this.clearAllButton = '.auto-complete__clear-indicator';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/auto-complete');
  }

  async enterColors(colors) {
    for (const color of colors.split(',')) {
      await this.page.fill(this.multiInput, color.trim());
      await this.page.keyboard.press('Enter');
    }
  }

  async getEnteredColors() {
    return this.page.$$eval(this.colorTags, elements => elements.map(e => e.textContent));
  }

  async clearColors() {
    await this.page.click(this.clearAllButton);
  }
}

module.exports = AutoCompletePage;
