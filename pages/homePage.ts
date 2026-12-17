import { Page, Locator, expect } from '@playwright/test';
import { basePage } from '../pages/basePage'; 
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';

export class homePage extends basePage {
  readonly homeLink: Locator;
  readonly loggedInUser: Locator;
  readonly deleteAccount: () => Promise<void>;
  readonly accountDeletedText: Locator;
  readonly continueButton: Locator;
  readonly logoutButton: Locator;
  readonly footer: Footer;
  readonly navBar: Navbar;

  constructor(page: Page) {
    super(page); 
    this.homeLink = this.navbar.home;
    this.loggedInUser = page.getByText('Logged in as'); 
    this.deleteAccount = () => this.navbar.deleteAccount();
    this.accountDeletedText = page.locator('[data-qa="account-deleted"]');
    this.continueButton = page.locator('[data-qa="continue-button"]');
    this.logoutButton = this.navbar.logout;
    this.footer = new Footer(page);
    this.navBar = new Navbar(page);
  }

  async checkHomePage(){
    const color = await this.homeLink.evaluate((el) => {
      return window.getComputedStyle(el).color;
    });
    
    expect(color).toBe('rgb(255, 165, 0)');
  }
  
  async loggedInUserVerification(name: string) {
    await expect(this.loggedInUser).toBeVisible();
    await expect(this.loggedInUser).toHaveText(`Logged in as ${name}`);
  }

  async deleteAccountLink() {  
    await this.deleteAccount();
   }

  async AccountDeletedVerification() {
    await expect(this.accountDeletedText).toBeVisible();
  }

  async clickContinueButton() {
    await this.continueButton.click();
  }

  async clickLogoutButton() {
    await this.navbar.logoutUser();
  }
}