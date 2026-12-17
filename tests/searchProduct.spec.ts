import { test } from '@playwright/test';
import { homePage } from '../pages/homePage'; 
import { productsPage } from '../pages/productsPage';
import { Navbar } from '../components/Navbar';

test.describe('Search Product', () => {
  let HomePage : homePage;
  let ProductsPage: productsPage;
  let navbar: Navbar;
  
  const product = {
    name: 'Stylish Dress',
 }


  test.beforeEach(async ({ page }) => {
    await page.goto('https://automationexercise.com/');
    
    HomePage = new homePage(page);
    ProductsPage = new productsPage(page);
    navbar = new Navbar(page);
  });

  test('get started link', async () => {
    await HomePage.checkHomePage(); 
  });

  test('Verify Products and product details', async ({ page }) => {
    await navbar.goToProducts();
    await page.waitForURL(/\/products\/?$/, { waitUntil: 'domcontentloaded' });
    await ProductsPage.verifyAllProductsDisplayed();
    await ProductsPage.searchForProduct(product.name);
    await ProductsPage.verifySearchedProductsDisplayed(product.name);
  });

});