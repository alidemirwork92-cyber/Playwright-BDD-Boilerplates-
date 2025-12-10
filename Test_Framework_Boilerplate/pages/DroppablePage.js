class DroppablePage {
  constructor(page) {
    this.page = page;
    this.draggable = '#draggable';
    this.droppable = '#droppable';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/droppable');
  }

  async dragAndDrop() {
    const draggableBox = await this.page.$(this.draggable);
    const droppableBox = await this.page.$(this.droppable);

    const draggableBoxRect = await draggableBox.boundingBox();
    const droppableBoxRect = await droppableBox.boundingBox();

    await this.page.mouse.move(
      draggableBoxRect.x + draggableBoxRect.width / 2,
      draggableBoxRect.y + draggableBoxRect.height / 2
    );
    await this.page.mouse.down();
    await this.page.mouse.move(
      droppableBoxRect.x + droppableBoxRect.width / 2,
      droppableBoxRect.y + droppableBoxRect.height / 2,
      { steps: 10 }
    );
    await this.page.mouse.up();
  }

  async getDropTargetText() {
    return (await this.page.textContent(this.droppable)).trim();
  }
}

module.exports = DroppablePage;
