import { Page, Locator, expect } from '@playwright/test';

interface CartRowExpected {
  unitPrice: string;
  quantity: string;
  totalPrice: string;
}

export class ProductsPage {
  readonly page: Page;
  readonly verifyAllProducts: Locator;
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
  readonly overlayAddToCartButton: Locator;
  readonly addedPopUp: Locator;
  readonly continueShoppingButton: Locator;
  readonly viewCartLink: Locator;
  readonly productsInTheCart: Locator;
  readonly cartRows: Locator;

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
    this.overlayAddToCartButton = page.locator('.productinfo .add-to-cart');

    this.addedPopUp = page.locator('#cartModal');
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.viewCartLink = page.getByRole('link', { name: 'View Cart' });
    this.productsInTheCart = page.locator('#cart_info_table');
    this.cartRows = this.page.locator('#cart_info_table tbody tr');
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

  async verifyProductsDisplayed(searchTerm: string) {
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

  async addingProductsToTheCart() {
    const totalCards = await this.searchedProductCards.count();
    const productsToAdd = Math.min(totalCards, 2);

    for (let index = 0; index < productsToAdd; index++) {
      const productCard = this.searchedProductCards.nth(index);
      await productCard.scrollIntoViewIfNeeded();

      const addButton = productCard.locator('.productinfo .add-to-cart');
      await expect(addButton).toBeVisible();
      await addButton.click();

      await expect(this.addedPopUp).toBeVisible();

      if (index === productsToAdd - 1) {
        await this.viewCartLink.click();
      } else {
        await this.continueShoppingButton.click();
      }
    }
  }

 async checkingTheProductsInTheCart(rows: CartRowExpected[]) {
  await expect(this.cartRows).toHaveCount(rows.length);

  for (let i = 0; i < rows.length; i++) {
    const row = this.cartRows.nth(i);
    await expect(row.locator('.cart_price')).toContainText(rows[i].unitPrice);
    await expect(row.locator('.cart_quantity')).toContainText(rows[i].quantity);
    await expect(row.locator('.cart_total')).toContainText(rows[i].totalPrice);
  }
 }
}