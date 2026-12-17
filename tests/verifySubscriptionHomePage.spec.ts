import { test } from '@playwright/test';
import { homePage } from '../pages/homePage';

test.describe('User get subscription from the Home Page', () => {
  let HomePage : homePage;
    const user={
     email: "buze@test.com"
    }

  test.beforeEach(async ({ page }) => {
    await page.goto('https://automationexercise.com/');
    
    HomePage = new homePage(page);
  });

  test('get started link', async () => {
    await HomePage.checkHomePage(); 
  });

 test('Verify subscription from home page', async ({ page }) => {
    await HomePage.footer.scrollDownToFooter();
    await HomePage.footer.verifyTextSubscription();
    await HomePage.footer.subscribingFromFooter(user.email);
  });

});