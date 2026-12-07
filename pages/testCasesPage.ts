import {Page, Locator, expect} from '@playwright/test';

export class testCasesPage {
    static verifyLoginText() {
        throw new Error('Method not implemented.');
    }
    readonly page!: Page;
    readonly header: Locator;

    constructor(page: Page) {
        this.header = page.getByRole('heading', { name: 'Test Cases', exact: true });
    }

    async verifyHeader (){
        await expect(this.header).toBeVisible();
    }
    
}