import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { homePage } from '../pages/homePage'; 
import { basePage } from '../pages/basePage';
import { registerPage } from '../pages/registerPage';
import { registerDetailPage } from '../pages/registerDetailPage';
import {accountCreatedPage} from '../pages/accountCreatedPage';

test.describe('Home Page items', () => {
  let BasePage : basePage;
  let HomePage : homePage;
  let RegisterPage: registerPage;
  let RegisterDetailPage: registerDetailPage;
  let AccountCreatedPage: accountCreatedPage;
  let page: Page;

  const user = {
    name: 'Buze',
    email: 'buzegg@test.com',
    password: 'Buze2005',
    birthDay: '10',
    birthMonth: 'August',
    birthYear: '1999',
    firstName: 'Buze',
    lastName: 'Khan',
    company: 'Buze Inc.',
    address1: '123 Main St',
    address2: 'Apt 4B',
    country: 'United States',
    state: 'California',
    city: 'Los Angeles',
    zipcode: '90001',
    mobileNumber: '1234567890'
  };

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto('https://automationexercise.com/');
    
    HomePage = new homePage(page);
    BasePage = new basePage(page);
    RegisterPage = new registerPage(page);
    RegisterDetailPage = new registerDetailPage(page);
    AccountCreatedPage = new accountCreatedPage(page);
  });

  test.afterAll(async () => {
    await page.close();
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
    await RegisterDetailPage.enterRegisterDetail(user.password, user.birthDay, user.birthMonth, user.birthYear, user.firstName, user.lastName, user.company, user.address1, user.address2, user.country, user.state, user.city, user.zipcode, user.mobileNumber);
    await RegisterDetailPage.clickCreateAccountButton();
  });

  test('Account Created Verification', async () => {
    await AccountCreatedPage.AccountCreatedVerification();
    await AccountCreatedPage.clickContinueButton();
  });

   test('LoggedIn User Verification', async () => {
    await HomePage.loggedInUserVerification(user.name);
  });

  test('Deleting the account', async () => {
    await HomePage.deleteAccount();
    await HomePage.AccountDeletedVerification();
    await HomePage.clickContinueButton();
    await HomePage.checkHomePage();
  });

});