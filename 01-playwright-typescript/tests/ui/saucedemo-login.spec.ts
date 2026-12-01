import { expect, test } from '../../fixtures/test-fixture';
import { invalidLogins, users } from '../../test-data/users';

test.describe('Sauce Demo login', () => {
  test('LOGIN_001 - standard user can log in', async ({ page, loginPage }) => {
    await loginPage.login(users.standard.username, users.standard.password);

    await expect(page).toHaveURL(/inventory\.html$/);
  });

  // Data-driven negative tests: each case stays on the login page and shows the expected error.
  for (const { id, scenario, username, password, error } of invalidLogins) {
    test(`${id} - ${scenario}`, async ({ page, loginPage }) => {
      await loginPage.login(username, password);

      await expect(loginPage.errorMessage).toContainText(error);
      await expect(page).not.toHaveURL(/inventory\.html$/);
    });
  }

  test('LOGIN_006 - inventory page cannot be opened without logging in', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/inventory.html');

    await expect(page).not.toHaveURL(/inventory\.html$/);
    //await expect(page.getByTestId('error')).toHaveText
   await expect(page.locator('[data-test="error"]')).toContainText(
      "Epic sadface: You can only access '/inventory.html' when you are logged in.",
    );
  });
});