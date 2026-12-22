import { test } from '@playwright/test';
import { homePage } from '../pages/homePage';
import { ProductsPage } from '../pages/productsPage';
import { Navbar } from '../components/Navbar';

test.describe('Home Page items', () => {
  let home: homePage;
  let products: ProductsPage;
  let navbar: Navbar;
  const rows = [
    { unitPrice: '500', quantity: '1', totalPrice: '500' },
    { unitPrice: '400', quantity: '1', totalPrice: '400' }
  ];

  test.beforeEach(async ({ page }) => {
    await page.route(/googlesyndication\.com|googleadservices\.com|doubleclick\.net|googletagmanager\.com|google-analytics\.com/, route => route.abort());
    await page.goto('https://automationexercise.com/');

    home = new homePage(page);
    products = new ProductsPage(page);
    navbar = new Navbar(page);
  });

  test('get started link', async () => {
    await home.checkHomePage();
  });

  test('Verify Products and product details', async ({ page }) => {
    await navbar.goToProducts();
    await page.waitForURL(/\/products\/?$/, { waitUntil: 'domcontentloaded' });
    await products.verifyAllProductsDisplayed();
    await products.addingProductsToTheCart();
    await products.checkingTheProductsInTheCart(rows);
  });
});