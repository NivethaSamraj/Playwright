const { test, expect } = require('@playwright/test');

test('Assertions demo', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  await expect(page).toHaveTitle(/Playwright/);
  await expect(page).toHaveURL(/playwright.dev/);

  const getStartedButton = page.getByRole('link', { name: 'Get started' });
  await expect(getStartedButton).toBeVisible();
  await expect(getStartedButton).toHaveText('Get started');
  await getStartedButton.click();

  const sum = 2 + 3;
  expect(sum).toBe(5);

  const fruits = ['apple', 'banana', 'mango'];
  expect(fruits).toContain('banana');
});
