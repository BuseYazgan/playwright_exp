import { test } from '@playwright/test';
import { homePage } from '../pages/homePage'; 
import {cartPage} from '../pages/cartPage';

test.describe('User verifies subscription from Cart page', () => {
  let HomePage : homePage;
  let CartPage: cartPage;
    const user={
     email: "buze@test.com"
    }

  test.beforeEach(async ({ page }) => {
    await page.goto('https://automationexercise.com/');
    
    HomePage = new homePage(page);
    CartPage= new cartPage(page);

  });

  test('get started link', async () => {
    await HomePage.checkHomePage(); 
  });

 test('Verify subscription from home page', async ({ page }) => {
    await CartPage.footer.scrollDownToFooter();
    await CartPage.footer.verifyTextSubscription();
    await CartPage.footer.subscribingFromFooter(user.email);
  });

});