import {Page, Locator, expect} from '@playwright/test';

export class registerDetailPage {
    readonly page: Page | undefined;
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly title: Locator;
    readonly password: Locator;
    readonly day: Locator;
    readonly month: Locator;
    readonly year: Locator;

    constructor(page: Page) {
        this.nameInput = page.locator('[data-qa="name"]');
        this.emailInput = page.locator('[data-qa="email"]');
        this.title = page.getByLabel('id_gender2');
        this.password = page.locator('[data-qa="password"]');
        this.day = page.locator('[data-qa="days"]');
        this.month = page.locator('[data-qa="months"]');
        this.year = page.locator('[data-qa="years"]');
    }

    
    async verifyNameAndEmail (name: string, email:string) 
{
    await expect(this.nameInput).toContainText(name);
    await expect(this.emailInput).toContainText(email);
}

async enterRegisterDetail(password: string, day: string, month: string, year:string){
    await this.title.check();
    await this.password.fill(password);
    await this.day.selectOption({ label: day });
    await this.day.selectOption({ label: month });
    await this.day.selectOption({ label: year });
}
}