import { expect, test } from '../../fixtures/test-fixtures';

test.describe('Sauce Demo shopping cart', () => {
  test('CART_001 - cart is empty when opened without adding products', async ({ cartPage }) => {
    await cartPage.open();

    await expect(cartPage.heading).toHaveText('Your Cart');
    await expect(cartPage.productNames).toHaveCount(0);
  });

  test('CART_002 - a single product can be added to the cart', async ({ inventoryPage, cartPage }) => {
    const productName = 'Sauce Labs Backpack';
    await inventoryPage.addProductToCart(productName);
    await cartPage.open();

    await expect(cartPage.productNames).toHaveCount(1);
    await expect(cartPage.productNames).toHaveText(productName);
  });

  test('CART_003 - multiple products can be added to the cart', async ({ inventoryPage, cartPage }) => {
    const productNames = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];
    for (const productName of productNames) {
      await inventoryPage.addProductToCart(productName);
    }
    await cartPage.open();

    await expect(cartPage.productNames).toHaveCount(productNames.length);
    await expect.poll(() => cartPage.getProductNames()).toEqual(productNames);
  });
});
