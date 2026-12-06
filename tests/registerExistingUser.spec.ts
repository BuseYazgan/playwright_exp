import { test } from '@playwright/test';
import type { Page } from '@playwright/test'; 
import { basePage } from '../pages/basePage';
import { registerPage } from '../pages/registerPage'

test.describe ('Logout', () => {
    
  let BasePage : basePage;
  let RegisterPage: registerPage;
  let page: Page;

  const user = {
    email: 'buzze@test.com',
    password: 'Buze2005',
  };

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto('https://automationexercise.com/');

    BasePage = new basePage(page);
    RegisterPage = new registerPage(page);
  });

  test.afterAll(async () => {
    await page.close();
  });

  test('Register existing user', async () => {
    await BasePage.registerButtonClick();
    await RegisterPage.verifyTitle();
    await RegisterPage.enterInformation(user.email, user.password);
    await RegisterPage.clickOnSignUpButton();
    await RegisterPage.verifyLoginText();
  });

});