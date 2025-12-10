// const { test, expect } = require('@playwright/test');

// test('Tabs test: click Origin, close ad if shown, then Use and What tabs with assertions', async ({ page }) => {
//   await page.goto('https://demoqa.com/tabs');

//   // Click Origin tab by id
//   const originTab = page.locator('#demo-tab-origin');
//   await originTab.click();

//   // Close ad if visible
//   const adCloseBtn = page.locator('#dismiss-button');
//     await adCloseBtn.click();
//     await expect(adCloseBtn).toBeHidden({ timeout: 5000 });
  
//   // Click Use tab by id
//   const useTab = page.locator('#demo-tab-use');
//   await useTab.click();

//   // Close ad if visible
//   if (await adCloseBtn.isVisible()) {
//     await adCloseBtn.click();
//     await expect(adCloseBtn).toBeHidden({ timeout: 5000 });
//   }

//   // Assert Use tab content
//   const usePanel = page.locator('#demo-tabpane-use');
//   await expect(usePanel).toBeVisible();
//   const useContent = await usePanel.textContent();
//   expect(useContent).toContain('This is the Use tab');

//   // Click What tab by id
//   const whatTab = page.locator('#demo-tab-what');
//   await whatTab.click();

//   // Close ad if visible
//   if (await adCloseBtn.isVisible()) {
//     await adCloseBtn.click();
//     await expect(adCloseBtn).toBeHidden({ timeout: 5000 });
//   }

//   // Assert What tab content
//   const whatPanel = page.locator('#demo-tabpane-what');
//   await expect(whatPanel).toBeVisible();
//   const whatContent = await whatPanel.textContent();
//   expect(whatContent).toContain('This is the What tab');
// });
