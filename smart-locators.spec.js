
const { test, expect } = require('@playwright/test');

test('Google search using smart locators', async ({ page }) => {
  await page.goto('https://www.google.com');

  await page.getByLabel('Search').fill('Playwright');
  await page.keyboard.press('Enter');

  await expect(page).toHaveTitle(/Playwright/i);
});
