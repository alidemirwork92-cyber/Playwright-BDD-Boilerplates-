const { test, expect } = require('@playwright/test');

test.describe('Accordion widget tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/accordian');
  });

  test('Expand and verify first section content', async ({ page }) => {
    //await page.click('.card-header#section1Heading');
    const content = await page.locator('.accordion .collapse.show .card-body').nth(0).textContent();
    expect(content.length).toBeGreaterThan(0);
  });

  test('Expand and verify second section content', async ({ page }) => {
    await page.click('.card-header#section2Heading');
    const content = await page.locator('.accordion .collapse.show .card-body').nth(0).textContent();
    expect(content.length).toBeGreaterThan(0);
  });

  test('Expand and verify third section content', async ({ page }) => {
    await page.click('.card-header#section3Heading');
    const content = await page.locator('.accordion .collapse.show .card-body').nth(0).textContent();
    expect(content.length).toBeGreaterThan(0);
  });
});
