import {Page, Locator, expect} from '@playwright/test';

export class registerPage {
    static verifyLoginText() {
        throw new Error('Method not implemented.');
    }
    readonly page!: Page;
    readonly title: Locator;
    readonly loginText: Locator;
    readonly signupNameInput: Locator;
    readonly signupEmailInput: Locator;
    readonly signUpButton: Locator;
    readonly loginNameInput: Locator;
    readonly loginPasswordInput: Locator;
    readonly loginButton: Locator;
    readonly loginNegativeMessage: Locator;
    readonly existingUserText: Locator;

    constructor(page: Page) {
        this.title= page.getByRole('heading', {name: /new user signup/i});
        this.loginText = page.getByRole('heading', {name: /login to your account/i});
        this.signupNameInput = page.locator('[data-qa="signup-name"]');
        this.signupEmailInput = page.locator('[data-qa="signup-email"]');
        this.signUpButton = page.locator('[data-qa="signup-button"]');
        this.loginNameInput = page.locator('[data-qa="login-email"]');
        this.loginPasswordInput = page.locator('[data-qa="login-password"]');
        this.loginButton = page.locator('[data-qa="login-button"]');
        this.loginNegativeMessage= page.locator('p', {hasText: 'Your email or password is incorrect!'});
        this.existingUserText = page.locator('p', {hasText: 'Email Address already exist!'});
    }

    async verifyTitle (){
        await expect(this.title).toBeVisible();
    }
    
    async verifyLoginText (){
        await expect(this.loginText).toBeVisible();
    }

    async verifyLoginErrorText(){
        await expect(this.loginNegativeMessage).toBeVisible();
    }

    async enterInformation(name: string, email: string){
        await this.signupNameInput.fill(name);
        await this.signupEmailInput.fill(email);

    }

    async enteringLoginCredentials(name: string, email: string) {
        await this.loginNameInput.fill(name);
        await this.loginPasswordInput.fill(email);

    }

    async clickOnSignUpButton (){
        await this.signUpButton.click();
    }

    async clickOnLoginButton (){ 
        await this.loginButton.click();
    }

    async verifyExistingUserText() {
       await expect(this.existingUserText).toBeVisible();
    }
}