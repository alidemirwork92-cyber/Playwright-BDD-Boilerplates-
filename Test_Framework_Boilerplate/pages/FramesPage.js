class FramesPage {
  constructor(page) {
    this.page = page;
    this.firstFrame = '#frame1';
    this.secondFrame = '#frame2';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/frames');
  }

  async getFirstFrameTitle() {
    const frame = await this.page.frame({ selector: this.firstFrame });
    return await frame.textContent('h1#sampleHeading');
  }

  async getSecondFrameTitle() {
    const frame = await this.page.frame({ selector: this.secondFrame });
    return await frame.textContent('h1#sampleHeading');
  }
}

module.exports = FramesPage;
