const { test, expect } = require('@playwright/test');

test.setTimeout(60000);

test('Create new account in PolicyCenter', async ({ page }) => {
  await page.goto('http://172.24.98.25:8480/pc/PolicyCenter.do');
  await page.waitForLoadState('domcontentloaded');

  await page.waitForSelector('input[name="Login-LoginScreen-LoginDV-Username"]', { state: 'visible' });
  await page.fill('input[name="Login-LoginScreen-LoginDV-Username"]', 'TA1');

  await page.waitForSelector('input[name="Login-LoginScreen-LoginDV-Password"]', { state: 'visible' });
  await page.fill('input[name="Login-LoginScreen-LoginDV-Password"]', 'gw');

  await page.click('input[name="Login-LoginScreen-LoginDV-Submit"]');

  await page.waitForSelector('text=Account', { timeout: 60000 });
  await page.click('text=Account');
  await page.click('text=New Account');

  await page.waitForSelector('input[name="CreateAccount-CreateAccountScreen-CreateAccountDV-CreateAccountContactInputSet-GlobalPersonNameInputSet-FirstName"]', { state: 'visible' });
  await page.fill('input[name="CreateAccount-CreateAccountScreen-CreateAccountDV-CreateAccountContactInputSet-GlobalPersonNameInputSet-FirstName"]', 'Jame');
  await page.fill('input[name="CreateAccount-CreateAccountScreen-CreateAccountDV-CreateAccountContactInputSet-GlobalPersonNameInputSet-LastName"]', 'Anderson');
  await page.click('text=Search');

  await page.waitForSelector('text=Create New Account');
  await page.click('text=Create New Account');
  await page.click('text=Person');

  await page.waitForSelector('select[name="CreateAccount-CreateAccountScreen-CreateAccountDV-ProducerSelectionInputSet-Producer"]', { state: 'visible' });
  await page.selectOption('select[name="CreateAccount-CreateAccountScreen-CreateAccountDV-ProducerSelectionInputSet-Producer"]', { label: 'Enigma Fire & Casualty' });

  await page.fill('input[name="CreateAccount-CreateAccountScreen-CreateAccountDV-CreateAccountContactInputSet-AddressInputSet-AddressLine1"]', '123 Main Street');
  await page.fill('input[name="CreateAccount-CreateAccountScreen-CreateAccountDV-CreateAccountContactInputSet-AddressInputSet-City"]', 'Chennai');
  await page.selectOption('select[name="CreateAccount-CreateAccountScreen-CreateAccountDV-CreateAccountContactInputSet-AddressInputSet-State"]', { label: 'TN' });
  await page.fill('input[name="CreateAccount-CreateAccountScreen-CreateAccountDV-CreateAccountContactInputSet-AddressInputSet-PostalCode"]', '600001');
  await page.fill('input[name="CreateAccount-CreateAccountScreen-CreateAccountDV-CreateAccountContactInputSet-DateOfBirth"]', '01/01/1990');

  await page.click('text=Update');

  await expect(page.locator('text=Account Summary')).toBeVisible({ timeout: 60000 });
});
