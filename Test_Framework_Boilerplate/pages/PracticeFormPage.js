class PracticeFormPage {
  constructor(page) {
    this.page = page;
    this.firstNameInput = '#firstName';
    this.lastNameInput = '#lastName';
    this.emailInput = '#userEmail';
    this.genderRadio = 'input[name="gender"][value="{value}"]';
    this.mobileInput = '#userNumber';
    this.dateOfBirthInput = '#dateOfBirthInput';
    this.subjectsInput = '#subjectsInput';
    this.hobbiesCheckbox = 'label[for="hobbies-checkbox-{value}"]';
    this.uploadPictureInput = '#uploadPicture';
    this.currentAddressInput = '#currentAddress';
    this.stateDropdown = '#state';
    this.stateOption = '#stateCity-wrapper div[id^="react-select-3-option-"]';
    this.cityDropdown = '#city';
    this.cityOption = '#stateCity-wrapper div[id^="react-select-4-option-"]';
    this.submitButton = '#submit';
    this.modalTitle = '#example-modal-sizes-title-lg';
    this.modalTable = '.table-responsive table';
    this.closeModalBtn = '#closeLargeModal';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/automation-practice-form');
  }

  async fillFirstName(name) {
    await this.page.fill(this.firstNameInput, name);
  }

  async fillLastName(name) {
    await this.page.fill(this.lastNameInput, name);
  }

  async fillEmail(email) {
    await this.page.fill(this.emailInput, email);
  }

  async selectGender(genderValue) {
    const selector = this.genderRadio.replace('{value}', genderValue);
    await this.page.click(selector);
  }

  async fillMobile(number) {
    await this.page.fill(this.mobileInput, number);
  }

  async setDateOfBirth(dateStr) {
    await this.page.fill(this.dateOfBirthInput, dateStr);
    await this.page.keyboard.press('Enter');
  }

  async fillSubjects(subjects) {
    for (const subject of subjects) {
      await this.page.fill(this.subjectsInput, subject);
      await this.page.keyboard.press('Enter');
    }
  }

  async selectHobbies(hobbies) {
    for (const hobby of hobbies) {
      const selector = this.hobbiesCheckbox.replace('{value}', hobby);
      await this.page.click(selector);
    }
  }

  async uploadPicture(fileName) {
    const filePath = require('path').resolve(__dirname, '../resources', fileName);
    await this.page.setInputFiles(this.uploadPictureInput, filePath);
  }

  async fillCurrentAddress(address) {
    await this.page.fill(this.currentAddressInput, address);
  }

  async selectState(stateName) {
    await this.page.click(this.stateDropdown);
    const options = await this.page.$$(this.stateOption);
    for (const option of options) {
      if ((await option.textContent()).trim() === stateName) {
        await option.click();
        break;
      }
    }
  }

  async selectCity(cityName) {
    await this.page.click(this.cityDropdown);
    const options = await this.page.$$(this.cityOption);
    for (const option of options) {
      if ((await option.textContent()).trim() === cityName) {
        await option.click();
        break;
      }
    }
  }

  async submitForm() {
    await this.page.click(this.submitButton);
  }

  async getModalTitle() {
    return await this.page.textContent(this.modalTitle);
  }

  async getSubmittedData() {
    return await this.page.textContent(this.modalTable);
  }

  async closeModal() {
    await this.page.click(this.closeModalBtn);
  }
}

module.exports = PracticeFormPage;
