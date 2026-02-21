import { Page, expect } from '@playwright/test';
import { Logger } from '../utils/logger';

/**
 * Base Page class - Contains common methods and locators used across all pages
 * All page classes should extend from this class
 */
export class BasePage {
  readonly page: Page;
  readonly logger = Logger;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL
   */
  async goto(url: string): Promise<void> {
    this.logger.info(`Navigating to URL: ${url}`);
    await this.page.goto(url);
  }

  /**
   * Fill text in an input field
   */
  async fillText(locator: string, text: string): Promise<void> {
    this.logger.info(`Filling text '${text}' in locator: ${locator}`);
    await this.page.fill(locator, text);
  }

  /**
   * Click on an element
   */
  async click(locator: string): Promise<void> {
    this.logger.info(`Clicking on locator: ${locator}`);
    await this.page.click(locator);
  }

  /**
   * Get text from an element
   */
  async getText(locator: string): Promise<string> {
    this.logger.info(`Getting text from locator: ${locator}`);
    return await this.page.textContent(locator) || '';
  }

  /**
   * Check if element is visible
   */
  async isVisible(locator: string): Promise<boolean> {
    this.logger.info(`Checking visibility of locator: ${locator}`);
    return await this.page.isVisible(locator);
  }

  /**
   * Get element count
   */
  async getElementCount(locator: string): Promise<number> {
    this.logger.info(`Getting count of elements: ${locator}`);
    return await this.page.locator(locator).count();
  }

  /**
   * Wait for element to be visible
   */
  async waitForElement(locator: string, timeout: number = 5000): Promise<void> {
    this.logger.info(`Waiting for element: ${locator}`);
    await this.page.waitForSelector(locator, { timeout });
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(name: string): Promise<void> {
    this.logger.info(`Taking screenshot: ${name}`);
    await this.page.screenshot({ path: `screenshots/${name}.png` });
  }

  /**
   * Get page title
   */
  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Get current URL
   */
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  /**
   * Verify element contains text
   */
  async verifyElementContainsText(
    locator: string,
    expectedText: string
  ): Promise<void> {
    this.logger.info(
      `Verifying element '${locator}' contains text: ${expectedText}`
    );
    await expect(this.page.locator(locator)).toContainText(expectedText);
  }
}
