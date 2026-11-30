import { type Locator, type Page, expect } from '@playwright/test';

export class LoginPage {
  private readonly loginButton: Locator;

  constructor(private readonly page: Page) {
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  private inputByPlaceholder(placeholder: string): Locator {
    return this.page.getByPlaceholder(placeholder);
  }

  async login(username: string, password: string): Promise<void> {
    await this.inputByPlaceholder('Username').fill(username);
    await this.inputByPlaceholder('Password').fill(password);
    await this.loginButton.click();
    await expect(this.page).toHaveURL(/inventory\.html$/);
  }
}
