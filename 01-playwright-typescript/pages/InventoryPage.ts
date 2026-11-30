import { type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  readonly heading: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly productDescriptions: Locator;
  readonly productImages: Locator;
  private readonly sortControl: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.locator('.title');
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');
    this.productDescriptions = page.locator('.inventory_item_desc');
    this.productImages = page.locator('.inventory_item_img img');
    this.sortControl = page.getByRole('combobox', { name: 'Sort products' });
  }

  async sortProductsByNameAscending(): Promise<void> {
    await this.sortControl.selectOption('az');
  }

  async addProductToCart(productName: string): Promise<void> {
    const product = this.page.locator('.inventory_item').filter({ hasText: productName });
    await product.getByRole('button', { name: 'Add to cart' }).click();
  }

  async getProductNames(): Promise<string[]> {
    return (await this.productNames.allTextContents()).map((name) => name.trim());
  }

  async getProductPrices(): Promise<string[]> {
    return (await this.productPrices.allTextContents()).map((price) => price.trim());
  }

  async getProductDescriptions(): Promise<string[]> {
    return (await this.productDescriptions.allTextContents()).map((description) => description.trim());
  }
}
