import { test } from '@playwright/test';
import { basePage } from '../pages/basePage';
import { registerPage } from '../pages/registerPage'

test.describe ('Logout', () => {
    
  let BasePage : basePage;
  let RegisterPage: registerPage;

  const user = {
    email: 'buzze@test.com',
    password: 'Buze2005',
  };

  test.beforeEach(async ({ page }) => {
    await page.goto('https://automationexercise.com/');

    BasePage = new basePage(page);
    RegisterPage = new registerPage(page);
  });

  test('Register existing user', async () => {
    await BasePage.registerButtonClick();
    await RegisterPage.verifyTitle();
    await RegisterPage.enterInformation(user.email, user.password);
    await RegisterPage.clickOnSignUpButton();
    await RegisterPage.verifyLoginText();
  });

});