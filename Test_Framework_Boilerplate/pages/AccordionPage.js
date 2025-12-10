class AccordionPage {
  constructor(page) {
    this.page = page;
    this.sectionHeaders = '.accordion .card-header button';
    this.sectionBodies = '.accordion .collapse.show .card-body';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/accordian');
  }

  async expandSection(sectionIndex) {
    const headers = await this.page.$$(this.sectionHeaders);
    await headers[sectionIndex].click();
  }

  async getSectionContent(sectionIndex) {
    // Wait for the section to expand
    await this.page.waitForSelector(`${this.sectionBodies}:nth-of-type(${sectionIndex + 1})`, { state: 'visible' });
    const bodies = await this.page.$$(this.sectionBodies);
    return bodies[sectionIndex] ? await bodies[sectionIndex].textContent() : '';
  }
}

module.exports = AccordionPage;
