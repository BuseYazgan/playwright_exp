import { test, expect } from '@playwright/test';
import { homePage } from '../pages/homePage'; 
import { basePage } from '../pages/basePage';
import { registerPage } from '../pages/registerPage';
import { registerDetailPage } from '../pages/registerDetailPage';

test.describe('Home Page items', () => {
  let BasePage : basePage;
  let HomePage : homePage;
  let RegisterPage: registerPage;
  let RegisterDetailPage: registerDetailPage;
  const user = {
    name: 'Buze',
    email: 'buze@test.com',
    password: 'Buze2005',
    birthDay: '10',
    birthMonth: 'August',
    birthYear: '1999'
  };

  test.beforeEach(async ({ page }) => {
    HomePage = new homePage(page);
    BasePage = new basePage(page);
    RegisterPage = new registerPage(page);
    RegisterDetailPage = new registerDetailPage(page);

    await page.goto('https://www.automationexercise.com/');
  });

  test('get started link', async () => {
    await HomePage.checkHomePage(); 
  });

  test('SignUp/Login steps', async () => {
    await BasePage.registerButtonClick();
    await RegisterPage.verifyTitle();
    await RegisterPage.enterInformation(user.name, user.email);
    await RegisterPage.clickOnSignUpButton();
    await RegisterDetailPage.verifyNameAndEmail(user.name, user.email);
    await RegisterDetailPage.enterRegisterDetail(user.password, user.birthDay, user.birthMonth, user.birthYear);
  });
});