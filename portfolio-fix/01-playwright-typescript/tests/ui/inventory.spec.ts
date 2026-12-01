import { expect, test } from '../../fixtures/test-fixtures';

const expectedProductNames = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)',
];

const expectedProductPrices = ['$29.99', '$9.99', '$15.99', '$49.99', '$7.99', '$15.99'];

test.describe('Sauce Demo inventory', () => {
  test('INV_001 - inventory page loads after login', async ({ page, inventoryPage }) => {
    await expect(page).toHaveURL(/inventory\.html$/);
    await expect(inventoryPage.heading).toBeVisible();
  });

  test('INV_002 - all expected products are listed', async ({ inventoryPage }) => {
    await expect(inventoryPage.productNames).toHaveCount(expectedProductNames.length);
  });

  test('INV_003 - product names match expected values', async ({ inventoryPage }) => {
    await expect.poll(() => inventoryPage.getProductNames()).toEqual(expectedProductNames);
  });

  test('INV_004 - product prices display correctly', async ({ inventoryPage }) => {
    await expect.poll(() => inventoryPage.getProductPrices()).toEqual(expectedProductPrices);
  });

  test('INV_005 - product images are displayed', async ({ inventoryPage }) => {
    await expect(inventoryPage.productImages).toHaveCount(expectedProductNames.length);

    for (const image of await inventoryPage.productImages.all()) {
      await expect(image).toBeVisible();
    }
  });

  test('INV_006 - product descriptions are displayed', async ({ inventoryPage }) => {
    await expect(inventoryPage.productDescriptions).toHaveCount(expectedProductNames.length);
    const descriptions = await inventoryPage.getProductDescriptions();
    expect(descriptions.every((description) => description.length > 0)).toBe(true);
  });

  test('INV_007 - products can be sorted by name A to Z', async ({ inventoryPage }) => {
    await inventoryPage.sortProductsByNameAscending();

    const sortedNames = await inventoryPage.getProductNames();
    expect(sortedNames).toEqual([...expectedProductNames].sort((first, second) => first.localeCompare(second)));
  });
});
