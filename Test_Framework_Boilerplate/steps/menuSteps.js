const { Given, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const MenuPage = require('../pages/MenuPage');

Given('I open the Menu page', async function () {
  this.menuPage = new MenuPage(this.page);
  await this.menuPage.navigate();
});

Then('the main menu should contain {string}, {string}, and {string}', async function (item1, item2, item3) {
  const menuItems = await this.menuPage.getMenuItemsText();
  expect(menuItems).toEqual(expect.arrayContaining([item1, item2, item3]));
});
