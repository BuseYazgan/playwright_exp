import { Page, Locator, expect } from '@playwright/test';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export class cartPage {
    readonly navbar: Navbar;
    readonly footer: Footer;
    readonly cartPage: Locator;

    constructor (page: Page){
        this.navbar = new Navbar(page);
        this.footer= new Footer(page);
        this.cartPage = page.getByRole('listitem', {name: 'Shopping Cart'});
    }

    async verifyCartPage() {
        await expect(this.cartPage).toBeVisible();
    }

    async subscriptionFromCartPage(email: string){
        await this.footer.scrollDownToFooter();
        await this.footer.verifyTextSubscription();
        await this.footer.subscribingFromFooter(email);
    }
}