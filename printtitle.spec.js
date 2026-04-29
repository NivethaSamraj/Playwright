const { test } = require('@playwright/test');

test('Print page title of example.com', async ({ page }) => {
  await page.goto('https://example.com');

  const title = await page.title();


  console.log('Page title:', title);
});
