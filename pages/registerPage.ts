import {Page, Locator, expect} from '@playwright/test';

export class registerPage {
    readonly page!: Page;
    readonly title: Locator;
    readonly signupNameInput: Locator;
    readonly signupEmailInput: Locator;
    readonly signUpButton: Locator;

    constructor(page: Page) {
        this.title= page.getByRole('heading', {name: /new user signup/i});
        this.signupNameInput = page.locator('[data-qa="signup-name"]');
        this.signupEmailInput = page.locator('[data-qa="signup-email"]');
        this.signUpButton = page.locator('[data-qa="signup-button"]');
    }

    async verifyTitle (){
        await expect(this.title).toBeVisible();
    }

    async enterInformation(name: string, email: string){
        await this.signupNameInput.fill(name);
        await this.signupEmailInput.fill(email);

    }

    async clickOnSignUpButton (){
        await this.signUpButton.click();
    }

}