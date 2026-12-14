import { Page, Locator } from '@playwright/test';
import { Navbar } from '../components/Navbar';

export class basePage {
  readonly page: Page;
  readonly navbar: Navbar;

  constructor(page: Page) {
    this.page = page;
    this.navbar = new Navbar(page);
  }

  async registerButtonClick() {
    await this.navbar.goToSignupLogin();
  }

  async testCasesButtonClick() {
    await this.navbar.goToTestCases();
  }
}