import { Page, Locator, expect } from '@playwright/test';
import { basePage } from '../pages/basePage'; 

export class homePage extends basePage {
  static checkHomePage() {
      throw new Error('Method not implemented.');
  }
  readonly homeLink: Locator;
  readonly loggedInUser: Locator;
  readonly deleteAccountLink: Locator;
  readonly accountDeletedText: Locator;
  readonly continueButton: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    super(page); 
    this.homeLink = page.getByRole('link', { name: 'Home' }); 
    this.loggedInUser = page.getByText('Logged in as'); 
    this.deleteAccountLink = page.getByRole('link', { name: 'Delete Account' });
    this.accountDeletedText = page.locator('[data-qa="account-deleted"]');
    this.continueButton = page.locator('[data-qa="continue-button"]');
    this.logoutButton = page.getByRole('link', { name: 'Logout' });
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

  async deleteAccount() {  
    await this.deleteAccountLink.click();
   }

  async AccountDeletedVerification() {
    await expect(this.accountDeletedText).toBeVisible();
  }

  async clickContinueButton() {
    await this.continueButton.click();
  }

  async clickLogoutButton() {
    await this.logoutButton.click();
  }
}