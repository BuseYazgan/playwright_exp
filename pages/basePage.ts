import { Page, Locator } from '@playwright/test';

export class basePage {
  readonly page: Page;
  readonly registerButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.registerButton = page.getByRole('link', { name: 'Signup / Login' });
  }

  async registerButtonClick() {
    await this.registerButton.click();
  }
}