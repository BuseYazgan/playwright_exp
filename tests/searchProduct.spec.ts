import { test } from '@playwright/test';
import { homePage } from '../pages/homePage'; 
import { ProductsPage } from '../pages/productsPage';
import { Navbar } from '../components/Navbar';

test.describe('Search Product', () => {
  let HomePage : homePage;
  let products: ProductsPage;
  let navbar: Navbar;
  
  const product = {
    name: 'Stylish Dress',
 }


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
    await products.searchForProduct(product.name);
    await products.verifyProductsDisplayed(product.name);
  });

});