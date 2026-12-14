import { Page, Locator, expect } from '@playwright/test';
import { basePage } from '../pages/basePage'; 

export class homePage extends basePage {
  readonly homeLink: Locator;
  readonly loggedInUser: Locator;
  readonly deleteAccount: () => Promise<void>;
  readonly accountDeletedText: Locator;
  readonly continueButton: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    super(page); 
    this.homeLink = this.navbar.home;
    this.loggedInUser = page.getByText('Logged in as'); 
    this.deleteAccount = () => this.navbar.deleteAccount();
    this.accountDeletedText = page.locator('[data-qa="account-deleted"]');
    this.continueButton = page.locator('[data-qa="continue-button"]');
    this.logoutButton = this.navbar.logout;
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