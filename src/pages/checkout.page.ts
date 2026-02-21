import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Checkout Page Object
 * Handles all interactions with the checkout page
 */
export class CheckoutPage extends BasePage {
  // Checkout Step One Locators
  private readonly firstNameInput = '#first-name';
  private readonly lastNameInput = '#last-name';
  private readonly postalCodeInput = '#postal-code';
  private readonly continueButton = '#continue';
  private readonly cancelButton = '#cancel';
  private readonly firstNameError = '[data-test="error"]';

  // Checkout Step Two Locators
  private readonly itemTotal = '.summary_subtotal_label';
  private readonly tax = '.summary_tax_label';
  private readonly totalPrice = '.summary_total_label';
  private readonly finishButton = '#finish';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify checkout step one is displayed
   */
  async verifyCheckoutStepOne(): Promise<void> {
    this.logger.info('Verifying Checkout Step One');
    await this.waitForElement(this.firstNameInput);
    const pageTitle = await this.getText('.title');
    expect(pageTitle).toContain('Checkout: Your Information');
  }

  /**
   * Fill checkout information
   */
  async fillCheckoutInformation(
    firstName: string,
    lastName: string,
    postalCode: string
  ): Promise<void> {
    this.logger.info(
      `Filling checkout information: ${firstName} ${lastName} ${postalCode}`
    );
    await this.fillText(this.firstNameInput, firstName);
    await this.fillText(this.lastNameInput, lastName);
    await this.fillText(this.postalCodeInput, postalCode);
  }

  /**
   * Click continue button to proceed to step two
   */
  async continueToStepTwo(): Promise<void> {
    this.logger.info('Continuing to checkout step two');
    await this.click(this.continueButton);
  }

  /**
   * Verify checkout step two is displayed
   */
  async verifyCheckoutStepTwo(): Promise<void> {
    this.logger.info('Verifying Checkout Step Two');
    await this.waitForElement(this.itemTotal);
    const pageTitle = await this.getText('.title');
    expect(pageTitle).toContain('Checkout: Overview');
  }

  /**
   * Get item total
   */
  async getItemTotal(): Promise<string> {
    this.logger.info('Getting item total');
    return await this.getText(this.itemTotal);
  }

  /**
   * Get tax amount
   */
  async getTaxAmount(): Promise<string> {
    this.logger.info('Getting tax amount');
    return await this.getText(this.tax);
  }

  /**
   * Get total price
   */
  async getTotalPrice(): Promise<string> {
    this.logger.info('Getting total price');
    return await this.getText(this.totalPrice);
  }

  /**
   * Click finish button to complete purchase
   */
  async finishOrder(): Promise<void> {
    this.logger.info('Finishing order');
    await this.click(this.finishButton);
  }

  /**
   * Click cancel button
   */
  async cancel(): Promise<void> {
    this.logger.info('Canceling checkout');
    await this.click(this.cancelButton);
  }

  /**
   * Get error message
   */
  async getErrorMessage(): Promise<string> {
    return await this.getText(this.firstNameError);
  }

  /**
   * Verify error message is displayed
   */
  async verifyErrorMessageDisplayed(): Promise<void> {
    this.logger.info('Verifying error message is displayed');
    await expect(this.page.locator(this.firstNameError)).toBeVisible();
  }
}
