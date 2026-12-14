import { test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { homePage } from '../pages/homePage'; 
import { productsPage } from '../pages/productsPage';
import { Navbar } from '../components/Navbar';

test.describe('Home Page items', () => {
  let HomePage : homePage;
  let ProductsPage: productsPage;
  let navbar: Navbar;
  let page: Page;

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto('https://automationexercise.com/');
    
    HomePage = new homePage(page);
    ProductsPage = new productsPage(page);
    navbar = new Navbar(page);
  });

  test.afterAll(async () => {
    await page.close();
  });

  test('get started link', async () => {
    await HomePage.checkHomePage(); 
  });

 test('Verify Products and product details', async () => {
    await navbar.goToProducts();
    await ProductsPage.verifyAllProductsDisplayed();
    await ProductsPage.clickViewFirstProduct();
    await ProductsPage.verifyFirstProductDetailsDisplayed();
  });

});