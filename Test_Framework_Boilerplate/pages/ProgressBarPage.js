class ProgressBarPage {
  constructor(page) {
    this.page = page;
    this.startStopButton = '#startStopButton';
    this.progressBar = '#progressBar > div';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/progress-bar');
  }

  async startProgress() {
    await this.page.click(this.startStopButton);
  }

  async getProgressValue() {
    const style = await this.page.getAttribute(this.progressBar, 'style');
    const match = style.match(/width:\s*(\d+)%/);
    if (match) {
      return parseInt(match[1]);
    }
    return 0;
  }
}

module.exports = ProgressBarPage;
