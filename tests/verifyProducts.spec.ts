import { test } from '@playwright/test';
import { homePage } from '../pages/homePage'; 
import { ProductsPage } from '../pages/productsPage';
import { Navbar } from '../components/Navbar';

test.describe('Home Page items', () => {
  let HomePage : homePage;
  let products: ProductsPage;
  let navbar: Navbar;

  test.beforeEach(async ({ page }) => {
    await page.goto('https://automationexercise.com/');
    
    HomePage = new homePage(page);
    products = new ProductsPage(page);
    navbar = new Navbar(page);
  });

  test('get started link', async () => {
    await HomePage.checkHomePage(); 
  });

 test('Verify Products and product details', async ({ page }) => {
    await navbar.goToProducts();
    await page.waitForURL(/\/products\/?$/, { waitUntil: 'domcontentloaded' });
    await products.verifyAllProductsDisplayed();
    await products.clickViewFirstProduct();
    await page.waitForURL(/\/product_details\/\d+\/?$/, { waitUntil: 'domcontentloaded' });
    await products.verifyFirstProductDetailsDisplayed();
  });

});