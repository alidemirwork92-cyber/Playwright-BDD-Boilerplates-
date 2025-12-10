class RadioButtonPage {
  constructor(page) {
    this.page = page;
    this.successMessage = '.text-success';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/radio-button');
  }

async selectRadio(option) {
  const optionLower = option.toLowerCase();

  let labelSelector = '';
  let inputSelector = '';

  if (optionLower === 'yes') {
    labelSelector = 'label[for="yesRadio"]';
    inputSelector = 'input#yesRadio';
  } else if (optionLower === 'impressive') {
    labelSelector = 'label[for="impressiveRadio"]';
    inputSelector = 'input#impressiveRadio';
  } else if (optionLower === 'no') {
    labelSelector = 'label[for="noRadio"]';
    inputSelector = 'input#noRadio';
  } else {
    throw new Error(`Unknown radio option: ${option}`);
  }

  await this.page.waitForSelector(labelSelector, { state: 'visible' });

  const isEnabled = await this.page.isEnabled(inputSelector);
  if (!isEnabled) {
    throw new Error(`Radio button "${option}" is disabled and cannot be clicked.`);
  }

  // Scroll label into view explicitly
  await this.page.$eval(labelSelector, el => el.scrollIntoView({ behavior: 'auto', block: 'center', inline: 'center' }));

  // Use force click to bypass any issues with overlapping or obscured elements
  await this.page.click(labelSelector, { force: true });
}


  async getSuccessMessage() {
    await this.page.waitForSelector(this.successMessage, { state: 'visible' });
    return await this.page.textContent(this.successMessage);
  }
}

module.exports = RadioButtonPage;
