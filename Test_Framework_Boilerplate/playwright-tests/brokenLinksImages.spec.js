const { test, expect } = require('@playwright/test');
const { URL } = require('url');

test('Broken Links - handle page with broken images/links', async ({ page }) => {
  await page.goto('https://demoqa.com/broken', {
    waitUntil: 'domcontentloaded',
    timeout: 10000
  });

  const images = await page.$$('img');
  const pageUrl = page.url();

  for (const img of images) {
    const imgSrc = await img.getAttribute('src');
    if (imgSrc) {
      let absoluteUrl;
      try {
        absoluteUrl = new URL(imgSrc, pageUrl).href;
        const response = await page.request.get(absoluteUrl);
        console.log(`Image ${absoluteUrl} - status: ${response.status()}`);
      } catch (e) {
        console.error(`Failed to fetch ${imgSrc}:`, e.message);
      }
    }
  }

  await expect(page).toHaveTitle(/DEMOQA/);
});
