import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { homePage } from '../pages/homePage'; 
import { basePage } from '../pages/basePage';
import { testCasesPage } from '../pages/testCasesPage';

test.describe('Home Page items', () => {
  let BasePage : basePage;
  let HomePage : homePage;
  let TestCasesPage: testCasesPage;
  let page: Page;

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto('https://automationexercise.com/');
    
    HomePage = new homePage(page);
    BasePage = new basePage(page);
    TestCasesPage = new testCasesPage(page);
  });

  test.afterAll(async () => {
    await page.close();
  });

  test('get started link', async () => {
    await HomePage.checkHomePage(); 
  });

  test('Viewing test cases', async () => {
    await BasePage.testCasesButtonClick();
    await TestCasesPage.verifyHeader();
  });


});