const { test, expect } = require('@playwright/test');

test('Amazon dropdown interaction', async ({ page }) => {
  await page.goto('https://www.amazon.in/');

  const categoryDropdown = page.locator('#searchDropdownBox');
  await categoryDropdown.selectOption('search-alias=electronics');
  await expect(categoryDropdown).toHaveValue('search-alias=electronics');

  await page.locator('#twotabsearchtextbox').fill('laptop');
  await page.locator('#nav-search-submit-button').click();

  await expect(page).toHaveTitle(/laptop/i);
});
