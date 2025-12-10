class TextBoxPage {
  constructor(page) {
    this.page = page;
    this.fullNameInput = '#userName';
    this.emailInput = '#userEmail';
    this.currentAddressInput = '#currentAddress';
    this.permanentAddressInput = '#permanentAddress';
    this.submitButton = '#submit';
    this.output = '#output';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/text-box');
  }

  async fillForm(name, email, currentAddress, permanentAddress) {
    await this.page.fill(this.fullNameInput, name);
    await this.page.fill(this.emailInput, email);
    await this.page.fill(this.currentAddressInput, currentAddress);
    await this.page.fill(this.permanentAddressInput, permanentAddress);
    await this.page.click(this.submitButton);
  }

  async isOutputVisible() {
    return await this.page.isVisible(this.output);
  }
}

module.exports = TextBoxPage;
