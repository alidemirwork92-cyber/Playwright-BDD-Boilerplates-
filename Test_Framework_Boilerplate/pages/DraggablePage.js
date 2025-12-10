class DraggablePage {
  constructor(page) {
    this.page = page;
    this.draggable = '#dragBox';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/dragabble');
  }

  async getBoxPosition() {
    const box = await this.page.$(this.draggable);
    const boxBoundingBox = await box.boundingBox();
    return boxBoundingBox;
  }

  async dragBox(xOffset, yOffset) {
    const box = await this.page.$(this.draggable);
    const boxPos = await this.getBoxPosition();

    await box.hover();
    await this.page.mouse.down();
    await this.page.mouse.move(boxPos.x + xOffset, boxPos.y + yOffset);
    await this.page.mouse.up();
  }
}

module.exports = DraggablePage;
