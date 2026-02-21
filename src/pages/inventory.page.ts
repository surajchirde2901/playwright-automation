import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Inventory Page Object
 * Handles all interactions with the products/inventory page
 */
export class InventoryPage extends BasePage {
  // Locators
  private readonly pageTitle = '.title';
  private readonly productsList = '.inventory_list';
  private readonly productItem = '.inventory_item';
  private readonly productName = '.inventory_item_name';
  private readonly productPrice = '.inventory_item_price';
  private readonly addToCartButton = 'button[data-test*="add-to-cart"]';
  private readonly removeButton = 'button[data-test*="remove"]';
  private readonly cartBadge = '.shopping_cart_badge';
  private readonly cartLink = '.shopping_cart_link';
  private readonly sortDropdown = '[data-test="product-sort-container"]';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify inventory page is loaded
   */
  async verifyInventoryPageLoaded(): Promise<void> {
    this.logger.info('Verifying Inventory Page is loaded');
    await this.waitForElement(this.pageTitle);
    await expect(this.page.locator(this.pageTitle)).toContainText('Products');
  }

  /**
   * Get all product names
   */
  async getAllProductNames(): Promise<string[]> {
    this.logger.info('Getting all product names');
    const products = await this.page.locator(this.productName).allTextContents();
    return products;
  }

  /**
   * Get product count
   */
  async getProductCount(): Promise<number> {
    this.logger.info('Getting product count');
    return await this.getElementCount(this.productItem);
  }

  /**
   * Add product to cart by name
   */
  async addProductToCart(productName: string): Promise<void> {
    this.logger.info(`Adding product to cart: ${productName}`);
    const productLocator = this.page.locator(this.productItem).filter({
      hasText: productName,
    });
    await productLocator.locator(this.addToCartButton).click();
    this.logger.info(`Product added to cart: ${productName}`);
  }

  /**
   * Add multiple products to cart
   */
  async addMultipleProductsToCart(productNames: string[]): Promise<void> {
    this.logger.info(`Adding multiple products to cart: ${productNames.join(', ')}`);
    for (const productName of productNames) {
      await this.addProductToCart(productName);
    }
  }

  /**
   * Remove product from cart by name
   */
  async removeProductFromCart(productName: string): Promise<void> {
    this.logger.info(`Removing product from cart: ${productName}`);
    const productLocator = this.page.locator(this.productItem).filter({
      hasText: productName,
    });
    await productLocator.locator(this.removeButton).click();
    this.logger.info(`Product removed from cart: ${productName}`);
  }

  /**
   * Get cart item count from badge
   */
  async getCartItemCount(): Promise<number> {
    this.logger.info('Getting cart item count');
    const badge = await this.getText(this.cartBadge);
    return parseInt(badge, 10);
  }

  /**
   * Verify cart item count
   */
  async verifyCartItemCount(expectedCount: number): Promise<void> {
    this.logger.info(`Verifying cart item count: ${expectedCount}`);
    const count = await this.getCartItemCount();
    expect(count).toBe(expectedCount);
  }

  /**
   * Sort products by option
   */
  async sortProducts(sortOption: string): Promise<void> {
    this.logger.info(`Sorting products by: ${sortOption}`);
    await this.click(this.sortDropdown);
    await this.page.selectOption(this.sortDropdown, sortOption);
  }

  /**
   * Click on cart link to go to cart page
   */
  async goToCart(): Promise<void> {
    this.logger.info('Navigating to cart page');
    await this.click(this.cartLink);
  }

  /**
   * Get product price by name
   */
  async getProductPrice(productName: string): Promise<string> {
    this.logger.info(`Getting price for product: ${productName}`);
    const productLocator = this.page.locator(this.productItem).filter({
      hasText: productName,
    });
    const price = await productLocator.locator(this.productPrice).textContent();
    return price || '';
  }
}
