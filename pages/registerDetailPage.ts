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
    readonly newsletter: Locator;
    readonly offers: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly company: Locator;
    readonly address1: Locator;
    readonly address2: Locator;
    readonly country: Locator;
    readonly state: Locator;
    readonly city: Locator;
    readonly zipcode: Locator;
    readonly mobileNumber: Locator;
    readonly createAccountButton: Locator;

    constructor(page: Page) {
        this.nameInput = page.locator('[data-qa="name"]');
        this.emailInput = page.locator('[data-qa="email"]');
        this.title = page.getByRole('radio', { name: 'Mrs.' });
        this.password = page.locator('[data-qa="password"]');
        this.day = page.locator('[data-qa="days"]');
        this.month = page.locator('[data-qa="months"]');
        this.year = page.locator('[data-qa="years"]');
        this.title = page.getByRole('radio', { name: 'Mrs.' });
        this.newsletter = page.getByRole('checkbox', { name: 'Sign up for our newsletter!' });
        this.offers = page.getByRole('checkbox', { name: 'Receive special offers from our partners!' });
        this.firstName = page.locator('[data-qa="first_name"]');
        this.lastName = page.locator('[data-qa="last_name"]');
        this.company = page.locator('[data-qa="company"]');
        this.address1 = page.locator('[data-qa="address"]');
        this.address2 = page.locator('[data-qa="address2"]');
        this.country = page.locator('[data-qa="country"]');
        this.state = page.locator('[data-qa="state"]');
        this.city = page.locator('[data-qa="city"]');
        this.zipcode = page.locator('[data-qa="zipcode"]');
        this.mobileNumber = page.locator('[data-qa="mobile_number"]');
        this.createAccountButton = page.locator('[data-qa="create-account"]');
    }

    
async verifyNameAndEmail(name: string, email: string) {
  await expect(this.nameInput).toHaveValue(name);
  await expect(this.emailInput).toHaveValue(email);
}

async enterRegisterDetail(password: string, day: string, month: string, year:string, firstName: string, lastName: string, company: string, address1: string, address2: string, country: string, state: string, city: string, zipcode: string, mobileNumber: string) {
    await this.title.check();
    await this.password.fill(password);
    await this.day.selectOption({ label: day });
    await this.month.selectOption({ label: month });
    await this.year.selectOption({ label: year });
    await this.newsletter.check();
    await this.offers.check();
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.company.fill(company);
    await this.address1.fill(address1);
    await this.address2.fill(address2);
    await this.country.selectOption({ label: country });
    await this.state.fill(state);
    await this.city.fill(city);
    await this.zipcode.fill(zipcode);
    await this.mobileNumber.fill(mobileNumber);
}

async clickCreateAccountButton() {
    await this.createAccountButton.click();
}
}