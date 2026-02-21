/**
 * Error Handling & Debugging Guide
 * 
 * Best practices for handling errors, debugging tests,
 * and creating robust, maintainable test suites
 */

/**
 * 1. COMMON ISSUES AND SOLUTIONS
 */

export const commonIssuesAndSolutions = {
  elementNotFound: {
    problem: "Element not found / TimeoutError",
    causes: [
      "Selector is incorrect or page has changed",
      "Element is not visible (hidden, off-screen)",
      "Page is still loading, wait is too short",
      "Element is inside iframe"
    ],
    solutions: [
      "Verify selector using browser Inspector",
      "Use waitForElement() with increased timeout",
      "Check if page content loaded completely",
      "Use frame locators for iframe content"
    ],
    codeExample: `
      // ❌ Bad - might timeout
      await page.click('.product-name');

      // ✓ Good - wait first
      await page.waitForSelector('.product-name', { timeout: 10000 });
      await page.click('.product-name');

      // ✓ Better - use locator with explicit wait
      await page.locator('.product-name').click({ timeout: 10000 });
    `
  },

  authenticationFailed: {
    problem: "Login fails with valid credentials",
    causes: [
      "Credentials are wrong or expired",
      "Login page flow has changed",
      "Session timeout or cookies issues",
      "Incorrect locators for login fields"
    ],
    solutions: [
      "Verify credentials are correct in TestData",
      "Check if login selectors still exist",
      "Clear cookies/storage between test runs",
      "Add logs to trace login flow",
      "Use --headed mode to watch login process"
    ],
    codeExample: `
      // ✓ Add debugging
      async login(username: string, password: string): Promise<void> {
        this.logger.info(\`Attempting login with: \${username}\`);
        
        await this.fillText(this.usernameInput, username);
        this.logger.info('Username filled');
        
        await this.fillText(this.passwordInput, password);
        this.logger.info('Password filled');
        
        await this.click(this.loginButton);
        this.logger.info('Login button clicked');
        
        // Wait and verify success
        await this.page.waitForURL('**/inventory.html');
        this.logger.info('Login successful - redirected to inventory');
      }
    `
  },

  flakeyTests: {
    problem: "Tests pass sometimes, fail other times",
    causes: [
      "Race conditions / timing issues",
      "Insufficient waits for dynamic content",
      "Network delays",
      "Unsynced state between browser and test"
    ],
    solutions: [
      "Use explicit waits instead of hardcoded timeouts",
      "Wait for specific element visibility/state",
      "Avoid multiple rapid clicks/interactions",
      "Use page.waitForLoadState() for network",
      "Check for animations that block interactions"
    ],
    codeExample: `
      // ❌ Bad - flaky (hard timeout)
      await page.click('.product');
      await page.waitForTimeout(500);
      await page.click('.add-to-cart');

      // ✓ Good - explicit waits
      await page.waitForSelector('.product');
      await page.click('.product');
      await page.waitForSelector('.add-to-cart:not([disabled])');
      await page.click('.add-to-cart');

      // ✓ Better - using locators
      await page.locator('.product').click();
      await page.locator('.add-to-cart').click();
    `
  },

  networkErrors: {
    problem: "Tests fail due to network/API issues",
    causes: [
      "API endpoint is down",
      "Slow network connection",
      "CORS or authentication headers issues",
      "Request timeout"
    ],
    solutions: [
      "Increase timeout for network operations",
      "Mock API responses for isolated testing",
      "Check network tab in traces",
      "Verify backend is accessible",
      "Use page.waitForLoadState('networkidle')"
    ],
    codeExample: `
      // ✓ Wait for network to settle
      async navigateAndWaitForLoad(url: string): Promise<void> {
        await this.page.goto(url, { waitUntil: 'networkidle' });
        this.logger.info('Page loaded and network is idle');
      }

      // ✓ Handle network requests
      async monitorRequests(): Promise<void> {
        this.page.on('response', response => {
          if (response.status() >= 400) {
            this.logger.error(\`Request failed: \${response.url()} - \${response.status()}\`);
          }
        });
      }
    `
  }
};

/**
 * 2. DEBUGGING TECHNIQUES
 */

export const debuggingTechniques = {
  usingPlaywrightInspector: `
    # Run test in debug mode with UI
    npx playwright test --ui
    npx playwright test --ui tests/saucedemo.e2e.spec.ts
    npx playwright test -g "test name" --ui

    Features:
    - Step through test code line by line
    - Inspect DOM elements
    - View network requests
    - See console messages
    - Interact with the page
    - View test traces
  `,

  addingLogs: `
    import { Logger } from '../src/utils/logger';

    async addProductToCart(productName: string): Promise<void> {
      this.logger.info(\`Starting to add product: \${productName}\`);
      
      this.logger.debug(\`Searching for product in DOM\`);
      const productElement = this.page.locator('.product').filter({
        hasText: productName
      });
      
      this.logger.debug(\`Product found, clicking add to cart button\`);
      await productElement.click();
      
      this.logger.info(\`Product \${productName} added to cart successfully\`);
    }

    # Run with full logging
    npx playwright test --headed
  `,

  takingScreenshots: `
    async debugState(stepName: string): Promise<void> {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = \`debug-\${stepName}-\${timestamp}.png\`;
      
      await this.page.screenshot({ 
        path: \`./debug-screenshots/\${filename}\`,
        fullPage: true
      });
      
      this.logger.info(\`Screenshot saved: \${filename}\`);
    }

    // Usage in tests
    await pages.inventoryPage.debugState('after-login');
    await pages.cartPage.debugState('cart-view');
  `,

  recordingTraces: `
    const context = await browser.newContext();
    
    // Record trace
    await context.tracing.start({ screenshots: true, snapshots: true });
    
    // ... run test ...
    
    // Save trace
    await context.tracing.stop({ path: 'trace.zip' });

    # View trace
    npx playwright show-trace trace.zip
  `,

  inspectingDOM: `
    async inspectElement(selector: string): Promise<void> {
      const element = await this.page.$(selector);
      
      if (!element) {
        this.logger.error(\`Element not found: \${selector}\`);
        return;
      }

      const html = await element.evaluate(el => el.outerHTML);
      const classes = await element.evaluate(el => el.className);
      const attributes = await element.evaluate(el => 
        Array.from(el.attributes).map(a => \`\${a.name}=\${a.value}\`)
      );

      this.logger.info("Element inspection:");
      this.logger.info(\`  Selector: \${selector}\`);
      this.logger.info(\`  Classes: \${classes}\`);
      this.logger.info(\`  HTML: \${html}\`);
      this.logger.info(\`  Attributes: \${attributes.join(', ')}\`);
    }
  `,

  usingBrowserConsole: `
    // Evaluate JavaScript in browser context
    const value = await page.evaluate(() => {
      console.log("Current window location:", window.location.href);
      return document.querySelector('.product-name').textContent;
    });

    // Expose function to page
    await page.exposeFunction('log', (message: string) => {
      console.log('From page:', message);
    });

    await page.evaluate(() => {
      (window as any).log('Hello from page!');
    });
  `
};

/**
 * 3. ERROR HANDLING PATTERNS
 */

export const errorHandlingPatterns = {
  tryCatchInTests: `
    test('Handle errors gracefully', async ({ pages }) => {
      try {
        await pages.loginPage.navigateToLoginPage();
        await pages.loginPage.loginAsStandardUser();
      } catch (error) {
        console.error('Login failed:', error);
        // Take screenshot for debugging
        await pages.loginPage.takeScreenshot('login-failed');
        throw error; // Re-throw to fail the test
      }
    });
  `,

  customErrorMessages: `
    async fillCheckoutInformation(
      firstName: string,
      lastName: string,
      postalCode: string
    ): Promise<void> {
      try {
        await this.fillText(this.firstNameInput, firstName);
      } catch (error) {
        throw new Error(
          \`Failed to fill first name. 
           Selector: \${this.firstNameInput}
           Value: \${firstName}
           Error: \${error}\`
        );
      }

      // ... fill other fields
    }
  `,

  softAssertions: `
    import { test, expect } from '@playwright/test';

    test('Soft assertions - continue on failure', async ({ page }) => {
      // Soft assertions - test continues even if these fail
      await expect.soft(page.locator('.product')).toBeVisible();
      await expect.soft(page.locator('.price')).toContainText('$');
      
      // Hard assertion - test stops here if it fails
      await expect(page.locator('.add-to-cart')).toBeEnabled();
    });
  `,

  retryingFailedOperations: `
    async retryAsyncOperation<T>(
      operation: () => Promise<T>,
      maxRetries: number = 3,
      delayMs: number = 1000
    ): Promise<T> {
      let lastError: Error | null = null;

      for (let i = 0; i < maxRetries; i++) {
        try {
          this.logger.info(\`Attempt \${i + 1}/\${maxRetries}\`);
          return await operation();
        } catch (error) {
          lastError = error as Error;
          this.logger.warn(
            \`Attempt \${i + 1} failed: \${lastError.message}. 
             Retrying in \${delayMs}ms...\`
          );
          await new Promise(resolve => setTimeout(resolve, delayMs));
        }
      }

      throw new Error(
        \`Operation failed after \${maxRetries} retries. 
         Last error: \${lastError?.message}\`
      );
    }

    // Usage
    await this.retryAsyncOperation(
      () => this.addProductToCart('Sauce Labs Backpack'),
      3,  // max retries
      500 // delay between retries
    );
  `
};

/**
 * 4. BEST PRACTICES CHECKLIST
 */

export const bestPracticesChecklist = {
  testIsolation: [
    "✓ Each test should be independent",
    "✓ No shared state between tests",
    "✓ Use beforeEach to setup, afterEach to cleanup",
    "✓ Don't depend on test execution order"
  ],

  waitsAndTimeouts: [
    "✓ Use explicit waits, not hardcoded timeouts",
    "✓ Wait for element visibility, not just existence",
    "✓ Use waitForLoadState() for network changes",
    "✓ Set appropriate timeouts for your environment"
  ],

  selectorsAndLocators: [
    "✓ Use stable, semantic selectors",
    "✓ Avoid overly specific selectors",
    "✓ Use data-testid attributes when possible",
    "✓ Centralize selectors in page objects"
  ],

  loggingAndReporting: [
    "✓ Log important steps for debugging",
    "✓ Include context in error messages",
    "✓ Generate screenshots on failures",
    "✓ Collect traces for failed tests"
  ],

  performanceAndMaintenance: [
    "✓ Keep tests fast and focused",
    "✓ Run parallel tests to reduce suite time",
    "✓ Review and update tests when UI changes",
    "✓ Monitor and fix flaky tests immediately"
  ]
};

/**
 * 5. DEBUGGING WORKFLOW
 */

export const debuggingWorkflow = `
  Step 1: Identify the Problem
  ├─ Read error message carefully
  ├─ Check if it's a timeout or element not found
  ├─ Verify expected vs actual behavior
  └─ Reproduce locally

  Step 2: Gather Information
  ├─ Review test output/logs
  ├─ Check HTML report screenshots
  ├─ View network requests
  ├─ Inspect page traces
  └─ Review browser console for errors

  Step 3: Isolate the Issue
  ├─ Run the specific failing test
  ├─ Use --ui mode to step through
  ├─ Add detailed logging
  ├─ Take screenshots at key points
  └─ Check if test is flaky

  Step 4: Analyze Root Cause
  ├─ Is selector still valid?
  ├─ Has the page structure changed?
  ├─ Are there timing issues?
  ├─ Is data different?
  └─ Is network connectivity an issue?

  Step 5: Fix and Verify
  ├─ Fix the identified issue
  ├─ Run the test multiple times
  ├─ Verify fix doesn't break other tests
  └─ Clean up debug code

  Step 6: Document
  ├─ Note what caused the issue
  ├─ Document the solution
  ├─ Update selectors if needed
  └─ Update page objects
`;

/**
 * 6. USEFUL COMMANDS FOR DEBUGGING
 */

export const usefulCommands = {
  runWithLogging: "PWDEBUG=1 npx playwright test",
  runWithInspector: "npx playwright test --debug",
  runWithUI: "npx playwright test --ui",
  showreport: "npx playwright show-report",
  recordTest: "npx playwright codegen https://www.saucedemo.com",
  runSingleTest: "npx playwright test -g 'test name'",
  runWithHeaded: "npx playwright test --headed",
  runWithSlowmo: "npx playwright test --headed --workers=1 --slowmo=500",
  runWithTrace: "npx playwright test --trace=on",
  viewTrace: "npx playwright show-trace trace.zip"
};
