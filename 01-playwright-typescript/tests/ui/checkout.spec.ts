import { expect, test } from '../../fixtures/test-fixture';
import { checkoutValidation, users } from '../../test-data/users';

test.describe('Sauce Demo checkout', () => {
  test('CHK_001 - user can complete a purchase end to end', async ({ inventoryPage, cartPage, checkoutPage, loginPage }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await cartPage.open();
    await cartPage.checkout();
    await checkoutPage.fillInformation('Deepika', 'Nainta', 'M5V 2T6');

    await expect(checkoutPage.itemTotal).toHaveText('Item total: $29.99');

    await checkoutPage.finish();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('CHK_002 - item total adds up multiple products', async ({ inventoryPage, cartPage, checkoutPage, loginPage }) => {
   // await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.addProductToCart('Sauce Labs Backpack'); // $29.99
    await inventoryPage.addProductToCart('Sauce Labs Bike Light'); // $9.99
    await cartPage.open();
    await cartPage.checkout();
    await checkoutPage.fillInformation('Deepika', 'Nainta', 'M5V 2T6');

    await expect(checkoutPage.itemTotal).toHaveText('Item total: $39.98');
  });

  // Data-driven negative tests: each required field left empty shows its own error.
  for (const { id, field, firstName, lastName, postalCode, error } of checkoutValidation) {
    test(`${id} - checkout requires ${field}`, async ({ inventoryPage, cartPage, checkoutPage }) => {
      await inventoryPage.addProductToCart('Sauce Labs Backpack');
      await cartPage.open();
      await cartPage.checkout();
      await checkoutPage.fillInformation(firstName, lastName, postalCode);

      await expect(checkoutPage.errorMessage).toHaveText(error);
    });
  }
});