import { expect, test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('standard user can log in to Sauce Demo', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  const loginPage = new LoginPage(page);
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory\.html$/);
 // await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
});
