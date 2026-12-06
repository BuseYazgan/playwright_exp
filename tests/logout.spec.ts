import { test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { homePage } from '../pages/homePage'; 
import { basePage } from '../pages/basePage';
import { registerPage } from '../pages/registerPage'

test.describe ('Logout', () => {
    
  let BasePage : basePage;
  let HomePage : homePage;
  let RegisterPage: registerPage;
  let page: Page;

  const user = {
    name: 'Buze',
    email: 'buzze@test.com',
    password: 'Buze2005',
  };

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto('https://automationexercise.com/');
    
    HomePage = new homePage(page);
    BasePage = new basePage(page);
    RegisterPage = new registerPage(page);
  });

  test.afterAll(async () => {
    await page.close();
  });

  test('Logout steps', async () => {
    await BasePage.registerButtonClick();
    await RegisterPage.verifyLoginText();
    await RegisterPage.enteringLoginCredentials(user.email, user.password);
    await RegisterPage.clickOnLoginButton();
    await HomePage.loggedInUserVerification(user.name);
    await HomePage.clickLogoutButton();
    await RegisterPage.verifyLoginText();
  });

});