/**
 * Advanced Test Fixtures and Hooks
 * 
 * This file demonstrates advanced patterns for test setup, teardown,
 * and fixture creation in Playwright
 */

import { test as base, expect, Page } from '@playwright/test';
import { Pages } from  '../fixtures/pages.fixture';
import { Logger } from  '../utils/logger';

/**
 * Custom Test Fixture
 * 
 * Create a custom fixture that provides page objects and additional utilities
 * This extends the base Playwright test with custom setup/teardown
 */
export type TestFixtures = {
  pages: Pages;
  authenticatedPage: Pages;
};

/**
 * Define custom test with fixtures
 */
export const test = base.extend<TestFixtures>({
  /**
   * pages fixture - Initialize fresh page objects for each test
   */
  pages: async ({ page }, use) => {
    Logger.info('Setting up pages fixture');
    const pages = new Pages(page);

    // Add any global setup here if needed
    // Example: Enable all dialogs
    page.on('dialog', dialog => {
      Logger.warn(`Dialog detected: ${dialog.type()} - ${dialog.message()}`);
      dialog.accept();
    });

    // Provide fixture to test
    await use(pages);

    // Cleanup after test
    Logger.info('Tearing down pages fixture');
    // Add any global cleanup here if needed
  },

  /**
   * authenticatedPage fixture - Pre-authenticated user session
   * 
   * Use this when you want tests to start already logged in
   * Saves time by skipping login on every test
   */
  authenticatedPage: async ({ page }, use) => {
    Logger.info('Setting up authenticated page fixture');
    const pages = new Pages(page);

    // Perform login
    await pages.loginPage.navigateToLoginPage();
    await pages.loginPage.loginAsStandardUser();
    await pages.inventoryPage.verifyInventoryPageLoaded();

    Logger.info('User authenticated successfully');

    // Provide authenticated pages to test
    await use(pages);

    // Cleanup
    Logger.info('Tearing down authenticated page fixture');
  },
});

export { expect };

/**
 * EXAMPLE: Using custom fixtures in tests
 */

// Basic test with pages fixture
export const exampleBasic = test('Example: Basic test', async ({ pages }) => {
  await pages.loginPage.navigateToLoginPage();
  await pages.loginPage.loginAsStandardUser();
});

// Test with pre-authenticated fixture
export const exampleAuthenticated = test(
  'Example: Start already logged in',
  async ({ authenticatedPage }) => {
    // Already logged in, can start shopping immediately
    await authenticatedPage.inventoryPage.addProductToCart('Sauce Labs Backpack');
  }
);

/**
 * ADVANCED: Custom Hooks for Test Lifecycle
 * 
 * Use test.beforeAll, test.afterAll, test.beforeEach, test.afterEach
 */

export const advancedHooks = () => {
  /**
   * beforeAll - Runs once before all tests in this suite
   * Use for: Setting up test database, resources that can be reused
   */
  test.beforeAll(async () => {
    Logger.info('Suite started - Running beforeAll hook');
    // Example: Create test data in database
    // Example: Start mock server
  });

  /**
   * afterAll - Runs once after all tests in suite
   * Use for: Cleanup of shared resources
   */
  test.afterAll(async () => {
    Logger.info('Suite finished - Running afterAll hook');
    // Example: Delete test data
    // Example: Stop mock server
  });

  /**
   * beforeEach - Runs before each test
   * Use for: Individual test setup
   */
  test.beforeEach(async ({ page }) => {
    Logger.info('Test started - Running beforeEach hook');
    // Example: Clear browser storage
    // Example: Reset mock data
  });

  /**
   * afterEach - Runs after each test
   * Use for: Individual test cleanup and reporting
   */
  test.afterEach(async ({ page }, testInfo) => {
    Logger.info('Test finished - Running afterEach hook');

    // Capture screenshot on failure
    if (testInfo.status !== 'passed') {
      const screenshotPath = `test-results/${testInfo.title}-failure.png`;
      await page.screenshot({ path: screenshotPath });
      Logger.error(`Test failed: ${testInfo.title}`);
    }
  });
};

/**
 * PATTERN: Page State Assertion Fixture
 * 
 * Fixture that helps verify and assert page states
 */
export const createPageStateFixture = (page: Page) => ({
  /**
   * Assert user is logged in
   */
  assertLoggedIn: async () => {
    const url = page.url();
    expect(url).toContain('/inventory');
    Logger.info('✓ User is logged in');
  },

  /**
   * Assert user is on inventory page
   */
  assertOnInventoryPage: async () => {
    const url = page.url();
    expect(url).toContain('/inventory');
    Logger.info('✓ User is on inventory page');
  },

  /**
   * Assert user is on cart page
   */
  assertOnCartPage: async () => {
    const url = page.url();
    expect(url).toContain('/cart');
    Logger.info('✓ User is on cart page');
  },

  /**
   * Assert specific number of items in cart
   */
  assertCartItemCount: async (expectedCount: number) => {
    const badge = await page.locator('.shopping_cart_badge').textContent();
    const count = badge ? parseInt(badge, 10) : 0;
    expect(count).toBe(expectedCount);
    Logger.info(`✓ Cart contains ${count} items (expected: ${expectedCount})`);
  },
});

/**
 * PATTERN: Performance Assertion Fixture
 * 
 * Fixture for testing performance metrics
 */
export const createPerformanceFixture = () => ({
  /**
   * Measure page load time
   */
  measurePageLoadTime: async (page: Page) => {
    const navigationTiming = await page.evaluate(() => {
      const timing = window.performance.timing;
      return timing.loadEventEnd - timing.navigationStart;
    });

    Logger.info(`Page load time: ${navigationTiming}ms`);
    expect(navigationTiming).toBeLessThan(3000); // Less than 3 seconds
    return navigationTiming;
  },

  /**
   * Measure API response time
   */
  captureNetworkMetrics: async (page: Page) => {
    const metrics = await page.evaluate(() => {
      const entries = window.performance.getEntriesByType('navigation');
      if (entries.length > 0) {
        const navigation = entries[0] as PerformanceNavigationTiming;
        return {
          dns: navigation.domainLookupEnd - navigation.domainLookupStart,
          tcp: navigation.connectEnd - navigation.connectStart,
          ttfb: navigation.responseStart - navigation.fetchStart,
          response: navigation.responseEnd - navigation.responseStart,
          //dom: navigation.domInteractive - navigation.navigationStart,
          //load: navigation.loadEventEnd - navigation.navigationStart,
        };
      }
      return null;
    });

    Logger.info(`Network metrics: ${JSON.stringify(metrics, null, 2)}`);
    return metrics;
  },
});

/**
 * USAGE EXAMPLES
 */

export const usageExamples = {
  example1: `
    // Using custom fixture in a test
    test('Complete purchase with authenticated user', async ({ authenticatedPage }) => {
      const products = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];
      await authenticatedPage.inventoryPage.addMultipleProductsToCart(products);
      await authenticatedPage.inventoryPage.goToCart();
      await authenticatedPage.cartPage.verifyCartPageLoaded();
    });
  `,

  example2: `
    // Using hooks for setup and teardown
    test.beforeEach(async ({ pages }) => {
      await pages.loginPage.navigateToLoginPage();
      await pages.loginPage.loginAsStandardUser();
    });

    test('Add product to cart', async ({ pages }) => {
      await pages.inventoryPage.addProductToCart('Sauce Labs Backpack');
    });
  `,

  example3: `
    // Using page state assertions
    const pageState = createPageStateFixture(page);
    
    test('User can navigate', async () => {
      await pageState.assertLoggedIn();
      await pageState.assertCartItemCount(0);
    });
  `,

  example4: `
    // Using performance assertions
    const performance = createPerformanceFixture();
    
    test('Page loads within acceptable time', async ({ page }) => {
      await page.goto('https://www.saucedemo.com');
      const loadTime = await performance.measurePageLoadTime(page);
      console.log('Load time:', loadTime, 'ms');
    });
  `,
};

/**
 * TIPS FOR TEST FIXTURES AND HOOKS
 */

export const tips = {
  1: 'Use beforeAll/afterAll for expensive setup that can be reused',
  2: 'Use beforeEach/afterEach for test isolation',
  3: 'Custom fixtures provide reusable test infrastructure',
  4: 'Hooks execute in source order for beforeAll/beforeEach',
  5: 'Hooks execute in reverse order for afterEach/afterAll',
  6: 'Always cleanup resources in afterAll/afterEach hooks',
  7: 'Use fixtures for cross-cutting concerns (auth, performance)',
  8: 'Keep fixtures focused and single-responsibility',
  9: 'Document what each fixture setup and teardown does',
  10: 'Consider performance impact of fixtures on test suite',
};
