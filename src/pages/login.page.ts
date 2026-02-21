import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import { TestData } from '../utils/test-data';

/**
 * Login Page Object
 * Handles all interactions with the login page
 */
export class LoginPage extends BasePage {
  // Locators
  private readonly usernameInput = '#user-name';
  private readonly passwordInput = '#password';
  private readonly loginButton = '#login-button';
  private readonly errorMessage = '[data-test="error"]';
  private readonly appLogo = '.login_logo';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to login page
   */
  async navigateToLoginPage(): Promise<void> {
    await this.goto(TestData.BASE_URL);
    this.logger.info('Navigated to Login Page');
  }

  /**
   * Login with provided username and password
   */
  async login(username: string, password: string): Promise<void> {
    this.logger.info(`Logging in with username: ${username}`);
    await this.fillText(this.usernameInput, username);
    await this.fillText(this.passwordInput, password);
    await this.click(this.loginButton);
    this.logger.info('Login completed');
  }

  /**
   * Login with standard user
   */
  async loginAsStandardUser(): Promise<void> {
    await this.login(TestData.STANDARD_USER, TestData.STANDARD_PASSWORD);
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string> {
    return await this.getText(this.errorMessage);
  }

  /**
   * Check if error message is displayed
   */
  async isErrorMessageDisplayed(): Promise<boolean> {
    return await this.isVisible(this.errorMessage);
  }

  /**
   * Verify login page is loaded
   */
  async verifyLoginPageLoaded(): Promise<void> {
    this.logger.info('Verifying Login Page is loaded');
    await this.waitForElement(this.appLogo);
  }
}
