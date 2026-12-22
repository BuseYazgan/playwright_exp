import { Locator, Page, expect } from '@playwright/test';

export class Footer {
  readonly footer: Locator;
  readonly subscriptionText:Locator;
  readonly emailInput: Locator;
  readonly arrowButton: Locator;
  readonly successText: Locator;


  constructor(page: Page) {
    const footerContent = page.locator('#footer');

    this.footer = footerContent;
    this.subscriptionText = footerContent.getByText('SUBSCRIPTION');
    this.emailInput = footerContent.locator('#susbscribe_email');
    this.arrowButton = footerContent.locator('#subscribe');
    this.successText = footerContent.getByText('You have been successfully subscribed!');
  }

  
  async scrollDownToFooter() {
    await this.footer.scrollIntoViewIfNeeded();
  }

  async verifyTextSubscription () {
    await expect(this.subscriptionText).toBeVisible();
  }

  async subscribingFromFooter (email:string){
    await this.emailInput.fill(email);
    await this.arrowButton.click();
    await expect(this.successText).toBeVisible();
  } 
}