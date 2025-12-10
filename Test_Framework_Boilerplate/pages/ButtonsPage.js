class ButtonsPage {
  constructor(page) {
    this.page = page;
    this.doubleClickBtn = '#doubleClickBtn';
    this.rightClickBtn = '#rightClickBtn';
    this.dynamicClickBtn = 'div:nth-of-type(3) button';
    this.doubleClickMessage = '#doubleClickMessage';
    this.rightClickMessage = '#rightClickMessage';
    this.dynamicClickMessage = '#dynamicClickMessage';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/buttons');
  }

  async doubleClick() {
    await this.page.dblclick(this.doubleClickBtn);
  }

  async rightClick() {
    await this.page.click(this.rightClickBtn, { button: 'right' });
  }

  async singleClick() {
    await this.page.click(this.dynamicClickBtn);
  }

  async getDoubleClickMessage() {
    return await this.page.textContent(this.doubleClickMessage);
  }

  async getRightClickMessage() {
    return await this.page.textContent(this.rightClickMessage);
  }

  async getDynamicClickMessage() {
    return await this.page.textContent(this.dynamicClickMessage);
  }
}

module.exports = ButtonsPage;
