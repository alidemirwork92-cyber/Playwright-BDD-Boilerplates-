class TabsPage {
  constructor(page) {
    this.page = page;
    this.tabs = '.react-tabs__tab-list > div';
    this.tabContent = '.react-tabs__tab-panel--selected';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/tabs');
  }

  async selectTab(tabName) {
    const tabs = await this.page.$$(this.tabs);
    for (const tab of tabs) {
      const text = await tab.textContent();
      if (text.trim() === tabName) {
        await tab.click();
        return;
      }
    }
    throw new Error(`Tab with name "${tabName}" not found`);
  }

  async getTabContent() {
    return await this.page.textContent(this.tabContent);
  }
}

module.exports = TabsPage;
