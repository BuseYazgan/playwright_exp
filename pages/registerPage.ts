import { Page, Locator, expect } from '@playwright/test';

export class registerPage {
  readonly page: Page;
  readonly title: Locator;
  readonly loginText: Locator;
  readonly signupNameInput: Locator;
  readonly signupEmailInput: Locator;
  readonly signUpButton: Locator;
  readonly loginEmailInput: Locator;
  readonly loginPasswordInput: Locator;
  readonly loginButton: Locator;
  readonly loginNegativeMessage: Locator;
  readonly existingUserText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByRole('heading', { name: /new user signup/i });
    this.loginText = page.getByRole('heading', { name: /login to your account/i });
    this.signupNameInput = page.locator('[data-qa="signup-name"]');
    this.signupEmailInput = page.locator('[data-qa="signup-email"]');
    this.signUpButton = page.locator('[data-qa="signup-button"]');
    this.loginEmailInput = page.locator('[data-qa="login-email"]');
    this.loginPasswordInput = page.locator('[data-qa="login-password"]');
    this.loginButton = page.locator('[data-qa="login-button"]');
    this.loginNegativeMessage = page.getByText(/your email or password is incorrect/i);
    this.existingUserText = page.getByText(/email address already exist/i);
  }

  async verifyTitle() {
    await expect(this.title).toBeVisible();
  }

  async verifyLoginText() {
    await expect(this.loginText).toBeVisible();
  }

  async verifyLoginErrorText() {
    await expect(this.loginNegativeMessage).toBeVisible({ timeout: 10_000 });
  }

  async enterInformation(name: string, email: string) {
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
  }

  async enteringLoginCredentials(email: string, password: string) {
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
  }

  async clickOnSignUpButton() {
    await this.signUpButton.click();
  }

  async clickOnLoginButton() {
    await this.loginButton.click();
  }

  async verifyExistingUserText() {
    await expect(this.existingUserText).toBeVisible();
  }
}