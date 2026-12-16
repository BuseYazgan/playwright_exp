import { test } from '@playwright/test';
import {contactUsPage} from '../pages/contactUs';
import {homePage} from '../pages/homePage';

test.describe.fixme('Contact Us', () => {
    
  let ContactUsPage: contactUsPage;
  let HomePage: homePage;

  const message = {
   name: 'testopesto',
   email: 'test@example.com',
   subject: 'About testing',
   message: 'This is a test message for the contact us form.',
   filePath: 'files/contactUsForm.png',

 }

  test.beforeEach(async ({ page }) => {
    await page.goto('https://automationexercise.com/');

    ContactUsPage = new contactUsPage(page);
    HomePage = new homePage(page);
  });

  test('Contact Us submission returns Home after confirmation', async ({ page }) => {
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