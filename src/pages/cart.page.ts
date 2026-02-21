import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Cart Page Object
 * Handles all interactions with the shopping cart page
 */
export class CartPage extends BasePage {
  // Locators
  private readonly pageTitle = '.title';
  private readonly cartItem = '.cart_item';
  private readonly cartItemName = '.inventory_item_name';
  private readonly cartItemPrice = '.inventory_item_price';
  private readonly cartItemQuantity = '.cart_quantity';
  private readonly removeButton = 'button[data-test*="remove"]';
  private readonly continueShoppingButton = '#continue-shopping';
  private readonly checkoutButton = '#checkout';
  private readonly emptyCartMessage = '.cart_contents_container';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify cart page is loaded
   */
  async verifyCartPageLoaded(): Promise<void> {
    this.logger.info('Verifying Cart Page is loaded');
    await this.waitForElement(this.pageTitle);
    await expect(this.page.locator(this.pageTitle)).toContainText('Your Cart');
  }

  /**
   * Get all cart items
   */
  async getCartItems(): Promise<string[]> {
    this.logger.info('Getting all cart items');
    return await this.page.locator(this.cartItemName).allTextContents();
  }

  /**
   * Get cart items count
   */
  async getCartItemsCount(): Promise<number> {
    this.logger.info('Getting cart items count');
    return await this.getElementCount(this.cartItem);
  }

  /**
   * Verify product is in cart
   */
  async verifyProductInCart(productName: string): Promise<void> {
    this.logger.info(`Verifying product in cart: ${productName}`);
    const item = this.page.locator(this.cartItem).filter({ hasText: productName });
    await expect(item).toBeVisible();
  }

  /**
   * Verify product is not in cart
   */
  async verifyProductNotInCart(productName: string): Promise<void> {
    this.logger.info(`Verifying product not in cart: ${productName}`);
    const items = await this.getCartItems();
    expect(items.some(item => item.includes(productName))).toBeFalsy();
  }

  /**
   * Remove product from cart by name
   */
  async removeProductFromCart(productName: string): Promise<void> {
    this.logger.info(`Removing product from cart: ${productName}`);
    const cartItemLocator = this.page.locator(this.cartItem).filter({
      hasText: productName,
    });
    await cartItemLocator.locator(this.removeButton).click();
    this.logger.info(`Product removed from cart: ${productName}`);
  }

  /**
   * Get product price in cart
   */
  async getProductPriceInCart(productName: string): Promise<string> {
    this.logger.info(`Getting price for product in cart: ${productName}`);
    const cartItemLocator = this.page.locator(this.cartItem).filter({
      hasText: productName,
    });
    const price = await cartItemLocator.locator(this.cartItemPrice).textContent();
    return price || '';
  }

  /**
   * Click continue shopping button
   */
  async continueShopping(): Promise<void> {
    this.logger.info('Clicking continue shopping button');
    await this.click(this.continueShoppingButton);
  }

  /**
   * Click checkout button
   */
  async proceedToCheckout(): Promise<void> {
    this.logger.info('Proceeding to checkout');
    await this.click(this.checkoutButton);
  }

  /**
   * Verify cart is empty
   */
  async verifyCartIsEmpty(): Promise<void> {
    this.logger.info('Verifying cart is empty');
    const itemsCount = await this.getCartItemsCount();
    expect(itemsCount).toBe(0);
  }
}
