import { test as base, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import { users } from '../test-data/users';

type PageFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

/**
 * Page-object fixtures.
 * - loginPage: opens the login screen, not logged in.
 * - inventoryPage: logs in as standard_user first, so tests start on the inventory page.
 * - cartPage / checkoutPage: depend on inventoryPage, so they also start logged in.
 */
export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
  },

  inventoryPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL(/inventory\.html$/);
    await use(new InventoryPage(page));
  },

  cartPage: async ({ page, inventoryPage }, use) => {
    void inventoryPage; // ensures the user is logged in
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page, inventoryPage }, use) => {
    void inventoryPage; // ensures the user is logged in
    await use(new CheckoutPage(page));
  },
});

export { expect };
