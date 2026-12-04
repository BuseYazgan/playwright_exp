import {Page, Locator, expect} from '@playwright/test';

export class accountCreatedPage {
    readonly page: Page | undefined;
    readonly accountCreatedText: Locator;
    readonly continueButton: Locator;

    constructor(page: Page) {
        this.accountCreatedText = page.locator('[data-qa="account-created"]');
        this.continueButton = page.locator('[data-qa="continue-button"]');
    }

    
async AccountCreatedVerification() {
await this.accountCreatedText.isVisible(); 
}

async clickContinueButton() {
    await this.continueButton.click();
}
}