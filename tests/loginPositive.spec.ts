import { test } from '@playwright/test';
import { homePage } from '../pages/homePage'; 
import { basePage } from '../pages/basePage';
import { registerPage } from '../pages/registerPage';

test.describe('Home Page items', () => {
  let BasePage : basePage;
  let HomePage : homePage;
  let RegisterPage: registerPage;

  const user = {
    name: 'Buze',
    email: 'buzze@test.com',
    password: 'Buze2005',
  };

  test.beforeEach(async ({ page }) => {
    await page.goto('https://automationexercise.com/');
    
    HomePage = new homePage(page);
    BasePage = new basePage(page);
    RegisterPage = new registerPage(page);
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