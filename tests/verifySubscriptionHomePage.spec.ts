import { test } from '@playwright/test';
import { homePage } from '../pages/homePage'; 
import { productsPage } from '../pages/productsPage';
import { Navbar } from '../components/Navbar';

test.describe('Home Page items', () => {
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

 test('Verify Products and product details', async ({ page }) => {
    await HomePage.scrollDownToFooter();
    await HomePage.verifyTextSubscription();
    await HomePage.subscribingFromHomePage(user.email);
  });

});