class ResizablePage {
  constructor(page) {
    this.page = page;
    this.resizableBox = '#resizableBoxWithRestriction';
    this.handle = '#resizableBoxWithRestriction .react-resizable-handle'; // resize handle
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/resizable');
  }

  async getBoxSize() {
    const box = await this.page.$(this.resizableBox);
    const boxBoundingBox = await box.boundingBox();
    return boxBoundingBox;
  }

  async resizeBox(xOffset, yOffset) {
    const handle = await this.page.$(this.handle);
    const boxBefore = await this.getBoxSize();

    await handle.hover();
    await this.page.mouse.down();
    await this.page.mouse.move(boxBefore.x + boxBefore.width + xOffset, boxBefore.y + boxBefore.height + yOffset);
    await this.page.mouse.up();
  }
}

module.exports = ResizablePage;
