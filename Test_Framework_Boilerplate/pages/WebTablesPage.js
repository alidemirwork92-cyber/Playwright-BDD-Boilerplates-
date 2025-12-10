class WebTablesPage {
  constructor(page) {
    this.page = page;
    this.addButton = '#addNewRecordButton';
    this.firstNameInput = '#firstName';
    this.lastNameInput = '#lastName';
    this.emailInput = '#userEmail';
    this.ageInput = '#age';
    this.salaryInput = '#salary';
    this.departmentInput = '#department';
    this.submitButton = '#submit';
    this.tableRows = '.rt-tbody .rt-tr-group';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/webtables');
  }

  async clickAddButton() {
    await this.page.click(this.addButton);
  }

  async fillForm({ firstName, lastName, email, age, salary, department }) {
    await this.page.fill(this.firstNameInput, firstName);
    await this.page.fill(this.lastNameInput, lastName);
    await this.page.fill(this.emailInput, email);
    await this.page.fill(this.ageInput, age.toString());
    await this.page.fill(this.salaryInput, salary.toString());
    await this.page.fill(this.departmentInput, department);
  }

  async submit() {
    await this.page.click(this.submitButton);
  }

  async isRecordPresent(firstName, lastName) {
    const rows = await this.page.$$(this.tableRows);
    for (const row of rows) {
      const text = await row.textContent();
      if (text.includes(firstName) && text.includes(lastName)) {
        return true;
      }
    }
    return false;
  }
}

module.exports = WebTablesPage;
