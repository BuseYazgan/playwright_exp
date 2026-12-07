import { test } from '@playwright/test';
import type { Page } from '@playwright/test'; 
import { basePage } from '../pages/basePage';
import { registerPage } from '../pages/registerPage';
import {contactUsPage} from '../pages/contactUs';
import {homePage} from '../pages/homePage';

test.describe ('Logout', () => {
    
  let BasePage : basePage;
  let RegisterPage: registerPage;
  let ContactUsPage: contactUsPage;
  let HomePage: homePage;
  let page: Page;

  const message = {
   name: 'testopesto',
   email: 'test@example.com',
   subject: 'About testing',
   message: 'This is a test message for the contact us form.',
   filePath: 'files/contactUsForm.png',

 }

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto('https://automationexercise.com/');

    BasePage = new basePage(page);
    RegisterPage = new registerPage(page);
    ContactUsPage = new contactUsPage(page);
    HomePage = new homePage(page);
  });

  test('Contact Us submission returns Home after confirmation', async () => {
    const overloadedHeading = page.getByRole('heading', {
      name: /this website is under heavy load/i,
    });
    if (await overloadedHeading.isVisible()) {
      throw new Error('AutomationExercise is overloaded; retry the test later.');
    }

    await HomePage.checkHomePage();
    await ContactUsPage.clickOnContactUsButton();
    await ContactUsPage.verifyContactUsText();
    await ContactUsPage.fillContactUsForm(message.name, message.email, message.subject, message.message, message.filePath);
    await ContactUsPage.clickSubmitAndConfirm();
    await ContactUsPage.verifySuccessMessage();
    await ContactUsPage.clickOnHomeButton();
    await HomePage.checkHomePage();
  });

});