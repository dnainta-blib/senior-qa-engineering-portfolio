import { type Locator, type Page } from '@playwright/test';

export class CartPage {
  readonly heading: Locator;
  readonly productNames: Locator;
  private readonly cartButton: Locator;
  private readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.locator('.title');
    this.productNames = page.locator('.cart_item .inventory_item_name');
    this.cartButton = page.getByRole('button', { name: /^Cart/ });
    this.checkoutButton = page.getByTestId('checkout');
  }

  async open(): Promise<void> {
    await this.cartButton.click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async getProductNames(): Promise<string[]> {
    return (await this.productNames.allTextContents()).map((name) => name.trim());
  }
}
