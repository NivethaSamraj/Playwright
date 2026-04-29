
const { test, expect } = require('@playwright/test');

test('Flipkart search with filters', async ({ page }) => {
  await page.goto('https://www.flipkart.com/');


  const closeBtn = page.locator('button._2KpZ6l._2doB4z');
  if (await closeBtn.isVisible()) {
    await closeBtn.click();
  }


  await page.locator('input[name="q"]:not([readonly])').fill('mobile');
  await page.keyboard.press('Enter');

  await page.waitForSelector('div._4rR01T', { timeout: 60000 });

  const assuredCheckbox = page.getByText('Flipkart Assured');
  if (await assuredCheckbox.isVisible()) {
    await assuredCheckbox.click();
  }


  const sortRadio = page.getByText('Price -- High to Low');
  if (await sortRadio.isVisible()) {
    await sortRadio.click();
  }


  await page.waitForSelector('div._30jeq3', { timeout: 60000 });
  const prices = await page.locator('div._30jeq3').allTextContents();

  const numericPrices = prices
    .map(p => parseInt(p.replace(/[^0-9]/g, ''), 10))
    .filter(n => !isNaN(n));

  console.log("Extracted prices:", numericPrices.slice(0, 5));

 
  expect(numericPrices[0]).toBeGreaterThanOrEqual(numericPrices[1]);
});
