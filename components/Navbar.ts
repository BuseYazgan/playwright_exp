import { Locator, Page } from '@playwright/test';

export class Navbar {
  scrollDownToFooter() {
      throw new Error('Method not implemented.');
  }
  readonly home: Locator;
  readonly products: Locator;
  readonly cart: Locator;
  readonly signupLogin: Locator;
  readonly testCases: Locator;
  readonly apiTesting: Locator;
  readonly videoTutorials: Locator;
  readonly contactUs: Locator;
  readonly logout: Locator;
  readonly deleteAccountLink: Locator;

  constructor(page: Page) {
    const header = page.getByRole('banner');

    this.home = header.getByRole('link', { name: /Home/i });
    this.products = header.getByRole('link', { name: /Products/i });
    this.cart = header.getByRole('link', { name: /Cart/i });
    this.signupLogin = header.getByRole('link', { name: /Signup\s*\/\s*Login/i });
    this.testCases = header.getByRole('link', { name: /Test Cases/i });
    this.apiTesting = header.getByRole('link', { name: /API Testing/i });
    this.videoTutorials = header.getByRole('link', { name: /Video Tutorials/i });
    this.contactUs = header.getByRole('link', { name: /Contact us/i });
    this.logout = header.getByRole('link', { name: /Logout/i });
    this.deleteAccountLink = header.getByRole('link', { name: /Delete Account/i });
  }

  async goHome(): Promise<void> {
    await this.home.click();
  }

  async goToProducts(): Promise<void> {
    await this.products.click();
  }

  async goToCart(): Promise<void> {
    await this.cart.click();
  }

  async goToSignupLogin(): Promise<void> {
    await this.signupLogin.click();
  }

  async goToTestCases(): Promise<void> {
    await this.testCases.click();
  }

  async goToApiTesting(): Promise<void> {
    await this.apiTesting.click();
  }

  async goToVideoTutorials(): Promise<void> {
    await this.videoTutorials.click();
  }

  async goToContactUs(): Promise<void> {
    await this.contactUs.click();
  }

  async logoutUser(): Promise<void> {
    await this.logout.click();
  }

  async deleteAccount(): Promise<void> {
    await this.deleteAccountLink.click();
  }
}