import { Page, Locator, expect } from '@playwright/test';
import { basePage } from '../pages/basePage'; 

export class homePage extends basePage {
  readonly homeLink: Locator;
  readonly loggedInUser: Locator;
  readonly deleteAccount: () => Promise<void>;
  readonly accountDeletedText: Locator;
  readonly continueButton: Locator;
  readonly logoutButton: Locator;
  readonly footer: Locator;
  readonly subscriptionText: Locator;
  readonly emailInput: Locator;
  readonly arrowButton: Locator;
  readonly successText: Locator;

  constructor(page: Page) {
    super(page); 
    this.homeLink = this.navbar.home;
    this.loggedInUser = page.getByText('Logged in as'); 
    this.deleteAccount = () => this.navbar.deleteAccount();
    this.accountDeletedText = page.locator('[data-qa="account-deleted"]');
    this.continueButton = page.locator('[data-qa="continue-button"]');
    this.logoutButton = this.navbar.logout;
    this.footer= page.locator('id=footer');
    this.subscriptionText = page.getByText('SUBSCRIPTION');
    this.emailInput = page.locator('id=susbscribe_email');
    this.arrowButton = page.locator('id=subscribe');
    this.successText = page.getByText('You have been successfully subscribed!');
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

  async scrollDownToFooter() {
    await this.footer.scrollIntoViewIfNeeded();
  }

  async verifyTextSubscription () {
    await expect(this.subscriptionText).toBeVisible();
  }

  async subscribingFromHomePage (email:string){
    await this.emailInput.fill(email);
    await this.arrowButton.click();
    await expect(this.successText).toBeVisible();
  }
}