import { Page, Locator } from '@playwright/test';

export class basePage {
  readonly page: Page;
  readonly registerButton: Locator;
  readonly testCasesButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.registerButton = page.getByRole('link', { name: 'Signup / Login' });
    this.testCasesButton = page.getByRole('banner').getByRole('link', {
      name: /Test Cases/i,
    });
  }

  async registerButtonClick() {
    await this.registerButton.click();
  }

  async testCasesButtonClick() {
    await this.testCasesButton.click();
  }
}