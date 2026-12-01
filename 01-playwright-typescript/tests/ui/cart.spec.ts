import { expect, test } from '@playwright/test';
import { CartPage } from '../../pages/CartPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';

test.describe('test Sauce Demo shopping cart', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await new LoginPage(page).login('standard_user', 'secret_sauce');
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
  });

  test('CART_001 - cart is empty when opened without adding products', async () => {
    await cartPage.open();

    await expect(cartPage.heading).toHaveText('Your Cart');
    await expect(cartPage.productNames).toHaveCount(0);
  });

  test('CART_002 - a single product can be added to the cart', async () => {
    const productName = 'Sauce Labs Backpack';
    await inventoryPage.addProductToCart(productName);
    await cartPage.open();

    await expect(cartPage.productNames).toHaveCount(1);
    await expect(cartPage.productNames).toHaveText(productName);
  });

  test('CART_003 - multiple products can be added to the cart', async () => {
    const productNames = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];
    for (const productName of productNames) {
      await inventoryPage.addProductToCart(productName);
    }
    await cartPage.open();

    await expect(cartPage.productNames).toHaveCount(productNames.length);
    await expect.poll(() => cartPage.getProductNames()).toEqual(productNames);
  });
});
