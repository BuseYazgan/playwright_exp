import { Page, Locator, expect } from '@playwright/test';

export class productsPage {
readonly verifyAllProducts: Locator;
readonly page: Page;
readonly viewFirstProduct: Locator;
readonly productName: Locator;
readonly productCategory: Locator;
readonly productPrice: Locator;
readonly productAvailability: Locator;
readonly productCondition: Locator;
readonly productBrand: Locator;


  constructor(page: Page) { 
    this.page = page;
    this.verifyAllProducts = page.getByRole('heading', { name: 'All Products' });
    this.viewFirstProduct = page.getByRole('link', { name: 'View Product' }).first();
    this.productName = page.getByRole('heading', { name: 'Blue Top' });
    this.productCategory = page.getByText('Category: Women > Tops');
    this.productPrice = page.getByText('Rs. 500');
    this.productAvailability = page.getByText('Availability: In Stock');
    this.productCondition = page.getByText('Condition: New');
    this.productBrand = page.getByText('Brand: Polo');
  }

  async verifyAllProductsDisplayed() {
    await expect(this.verifyAllProducts).toBeVisible();
  }

  async clickViewFirstProduct() {
    await this.viewFirstProduct.click();
  }

  async verifyFirstProductDetailsDisplayed() {
    await expect(this.productName).toBeVisible();
    await expect(this.productCategory).toBeVisible();
    await expect(this.productPrice).toBeVisible();
    await expect(this.productAvailability).toBeVisible();
    await expect(this.productCondition).toBeVisible();
    await expect(this.productBrand).toBeVisible();
  }

}