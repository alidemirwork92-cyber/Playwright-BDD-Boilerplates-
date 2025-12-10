class DatePickerPage {
  constructor(page) {
    this.page = page;
    this.dateInput = '#datePickerMonthYearInput';
    this.dateTimeInput = '#dateAndTimePickerInput';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/date-picker');
  }

  async selectDate(dateStr) {
    await this.page.fill(this.dateInput, '');
    await this.page.type(this.dateInput, dateStr);
    await this.page.keyboard.press('Enter');
  }

  async getDateInputValue() {
    return await this.page.inputValue(this.dateInput);
  }

  async selectDateTime(dateTimeStr) {
    await this.page.fill(this.dateTimeInput, '');
    await this.page.type(this.dateTimeInput, dateTimeStr);
    await this.page.keyboard.press('Enter');
  }

  async getDateTimeInputValue() {
    return await this.page.inputValue(this.dateTimeInput);
  }
}

module.exports = DatePickerPage;
