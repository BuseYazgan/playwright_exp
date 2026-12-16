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
readonly searchProduct: Locator;
readonly searchButton: Locator;
readonly searchedProductsText: Locator;
readonly searchedProductCards: Locator;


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
    this.searchProduct = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.searchedProductsText = page.getByRole('heading', { name: 'Searched Products' });
    this.searchedProductCards = page.locator('.features_items .product-image-wrapper');
  }

  async verifyAllProductsDisplayed() {
    await expect(this.verifyAllProducts).toBeVisible();
  }

  async clickViewFirstProduct() {
    await this.viewFirstProduct.click();
  }

  async verifyFirstProductDetailsDisplayed() {
    await expect(this.productName).toBeVisible({ timeout: 15_000 });
    await expect(this.productCategory).toBeVisible();
    await expect(this.productPrice).toBeVisible();
    await expect(this.productAvailability).toBeVisible();
    await expect(this.productCondition).toBeVisible();
    await expect(this.productBrand).toBeVisible();
  }

  async searchForProduct(productName: string) {
    await this.searchProduct.fill(productName);
    await this.searchButton.click();
  }

  async verifySearchedProductsDisplayed(searchTerm: string) {
    await expect(this.searchedProductsText).toBeVisible();
    await expect(this.searchProduct).toHaveValue(searchTerm);
    await expect(this.searchedProductCards.first()).toBeVisible();

    const productCount = await this.searchedProductCards.count();
    for (let index = 0; index < productCount; index++) {
      const productCard = this.searchedProductCards.nth(index);
      await expect(productCard).toBeVisible();

      const productName = await productCard.locator('.productinfo p').innerText();
      expect(productName.toLowerCase()).toContain(searchTerm.trim().toLowerCase());
    }
  }

}