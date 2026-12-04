import {Page, Locator} from '@playwright/test';

export class deleteAccountPage {
    readonly page: Page | undefined;
    readonly accountDeletedText: Locator;
    readonly continueButton: Locator;


    constructor(page: Page) {
        this.accountDeletedText = page.locator('[data-qa="account-deleted"]');
        this.continueButton = page.locator('[data-qa="continue-button"]');
    }

    async AccountDeletedVerification() {
        await this.accountDeletedText.isVisible();
    }

    async clickContinueButton() {
        await this.continueButton.click();
    }
}