import { test } from '@playwright/test';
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

  test('registers, verifies, and deletes the account', async ({ page }) => {
    await page.goto('https://automationexercise.com/');
    
    const HomePage = new homePage(page);
    const BasePage = new basePage(page);
    const RegisterPage = new registerPage(page);
    const RegisterDetailPage = new registerDetailPage(page);
    const AccountCreatedPage = new accountCreatedPage(page);

    await test.step('Verify the home page', async () => {
    await HomePage.checkHomePage(); 
    });

    await test.step('Create an account', async () => {
    await BasePage.registerButtonClick();
    await RegisterPage.verifyTitle();
    await RegisterPage.enterInformation(user.name, user.email);
    await RegisterPage.clickOnSignUpButton();
    await RegisterDetailPage.verifyNameAndEmail(user.name, user.email);
    await RegisterDetailPage.enterRegisterDetail(user.password, user.birthDay, user.birthMonth, user.birthYear, user.firstName, user.lastName, user.company, user.address1, user.address2, user.country, user.state, user.city, user.zipcode, user.mobileNumber);
    await RegisterDetailPage.clickCreateAccountButton();
    });

    await test.step('Verify account creation and login', async () => {
    await AccountCreatedPage.AccountCreatedVerification();
    await AccountCreatedPage.clickContinueButton();
    await HomePage.loggedInUserVerification(user.name);
    });

    await test.step('Delete the account', async () => {
    await HomePage.deleteAccount();
    await HomePage.AccountDeletedVerification();
    await HomePage.clickContinueButton();
    await HomePage.checkHomePage();
    });
  });

});