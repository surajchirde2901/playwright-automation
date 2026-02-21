import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Order Confirmation Page Object
 * Handles all interactions with the order confirmation page
 */
export class ConfirmationPage extends BasePage {
  // Locators
  private readonly pageTitle = '.title';
  private readonly completeHeader = '.complete-header';
  private readonly completeText = '.complete-text';
  private readonly backHomeButton = '#back-to-products';
  private readonly burgerMenu = '#react-burger-menu-btn';
  private readonly logoutLink = '#logout_sidebar_link';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify order is completed
   */
  async verifyOrderCompleted(): Promise<void> {
    this.logger.info('Verifying order is completed');
    await this.waitForElement(this.completeHeader);
    const headerText = await this.getText(this.completeHeader);
    expect(headerText).toContain('Thank you for your order');
  }

  /**
   * Get order confirmation message
   */
  async getConfirmationMessage(): Promise<string> {
    this.logger.info('Getting confirmation message');
    return await this.getText(this.completeText);
  }

  /**
   * Click back to products button
   */
  async backToProducts(): Promise<void> {
    this.logger.info('Clicking back to products button');
    await this.click(this.backHomeButton);
  }

  /**
   * Open menu
   */
  async openMenu(): Promise<void> {
    this.logger.info('Opening menu');
    await this.click(this.burgerMenu);
  }

  /**
   * Logout
   */
  async logout(): Promise<void> {
    this.logger.info('Logging out');
    await this.openMenu();
    await this.click(this.logoutLink);
    this.logger.info('Logout successful');
  }
}
