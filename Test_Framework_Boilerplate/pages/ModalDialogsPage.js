class ModalDialogsPage {
  constructor(page) {
    this.page = page;
    this.smallModalButton = '#showSmallModal';
    this.largeModalButton = '#showLargeModal';
    this.modalTitle = '.modal-title';
    this.modalBody = '.modal-body';
    this.closeButton = '.modal-footer button';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/modal-dialogs');
  }

  async openSmallModal() {
    await this.page.click(this.smallModalButton);
  }

  async openLargeModal() {
    await this.page.click(this.largeModalButton);
  }

  async getModalTitle() {
    return this.page.locator(this.modalTitle).textContent();
  }

  async getModalContent() {
    return this.page.locator(this.modalBody).textContent();
  }

  async closeModal() {
    await this.page.click(this.closeButton);
  }
}

module.exports = ModalDialogsPage;
