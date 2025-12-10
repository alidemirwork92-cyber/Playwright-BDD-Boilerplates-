class SliderPage {
  constructor(page) {
    this.page = page;
    this.slider = 'input[type="range"]';
    this.sliderValue = '#sliderValue';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/slider');
  }

  async setSliderValue(value) {
    // Move slider to value (0-100)
    await this.page.$eval(this.slider, (slider, val) => slider.value = val, value);
    // Trigger input event
    await this.page.$eval(this.slider, slider => slider.dispatchEvent(new Event('input')));
  }

  async getSliderValue() {
    return await this.page.inputValue(this.slider);
  }
}

module.exports = SliderPage;
