import { test } from '@playwright/test';
import { homePage } from '../pages/homePage'; 
import { basePage } from '../pages/basePage';
import { testCasesPage } from '../pages/testCasesPage';

test.describe('Home Page items', () => {
  let BasePage : basePage;
  let HomePage : homePage;
  let TestCasesPage: testCasesPage;

  test.beforeEach(async ({ page }) => {
    await page.goto('https://automationexercise.com/');
    
    HomePage = new homePage(page);
    BasePage = new basePage(page);
    TestCasesPage = new testCasesPage(page);
  });

  test('get started link', async () => {
    await HomePage.checkHomePage(); 
  });

  test('Viewing test cases', async ({ page }) => {
    await BasePage.testCasesButtonClick();
    await page.waitForURL(/\/test_cases\/?$/, { waitUntil: 'domcontentloaded' });
    await TestCasesPage.verifyHeader();
  });


});