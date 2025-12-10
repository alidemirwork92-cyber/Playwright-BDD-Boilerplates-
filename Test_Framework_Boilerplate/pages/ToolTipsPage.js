class ToolTipsPage {
  constructor(page) {
    this.page = page;
    this.button = '#toolTipButton';
    this.tooltip = '.tooltip-inner';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/tool-tips');
  }

  async hoverOnButton() {
    await this.page.hover(this.button);
  }

  async getTooltipText() {
    await this.page.waitForSelector(this.tooltip, { state: 'visible' });
    return await this.page.textContent(this.tooltip);
  }
}

module.exports = ToolTipsPage;
