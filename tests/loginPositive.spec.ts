import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { homePage } from '../pages/homePage'; 
import { basePage } from '../pages/basePage';
import { registerPage } from '../pages/registerPage';

test.describe('Home Page items', () => {
  let BasePage : basePage;
  let HomePage : homePage;
  let RegisterPage: registerPage;
  let page: Page;

  const user = {
    name: 'Buze',
    email: 'buzeg@test.com',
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

  test('get started link', async () => {
    await HomePage.checkHomePage(); 
  });

  test('Login steps', async () => {
    await BasePage.registerButtonClick();
    await RegisterPage.verifyLoginText();
    await RegisterPage.enteringLoginCredentials(user.email, user.password);
    await RegisterPage.clickOnLoginButton();
    await HomePage.loggedInUserVerification(user.name);
  });


});