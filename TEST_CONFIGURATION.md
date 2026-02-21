/**
 * Test Configuration Guide
 * 
 * This file provides configuration examples and best practices
 * for running the Playwright tests efficiently
 */

/**
 * RUNNING TESTS - COMMON SCENARIOS
 * 
 * 1. Run all tests in your project:
 *    npx playwright test
 * 
 * 2. Run a single test:
 *    npx playwright test tests/saucedemo.e2e.spec.ts
 * 
 * 3. Run tests matching a pattern:
 *    npx playwright test -g "Should complete full purchase"
 * 
 * 4. Run tests on a specific browser:
 *    npx playwright test --project=chromium
 *    npx playwright test --project=firefox
 *    npx playwright test --project=webkit
 * 
 * 5. Run tests with UI (recommended for debugging):
 *    npx playwright test --ui
 * 
 * 6. Run tests in headed mode (see browser):
 *    npx playwright test --headed
 * 
 * 7. Run tests with maximum verbosity (debug mode):
 *    npx playwright test --debug
 * 
 * 8. Run tests and generate report:
 *    npx playwright test
 *    npx playwright show-report
 */

/**
 * TEST TAGS
 * 
 * Tag tests for selective execution:
 * 
 * @smoke - Critical happy path tests
 * @regression - Comprehensive feature tests
 * @ui - User interface tests
 * @performance - Performance-related tests
 * @skip - Tests to skip
 * 
 * Run tagged tests:
 * npx playwright test --grep @smoke
 * npx playwright test --grep @regression
 * 
 * Skip tagged tests:
 * npx playwright test --grep-invert @skip
 */

/**
 * ENVIRONMENT-SPECIFIC CONFIGURATION
 * 
 * Set environment variables:
 * 
 * export PLAYWRIGHT_HEADLESS=false  # Run in headed mode
 * export PLAYWRIGHT_SLOWMO=1000     # Slow down by 1 second
 * 
 * Or in package.json scripts:
 * "test:debug": "PLAYWRIGHT_HEADLESS=false npx playwright test --headed"
 * "test:slow": "PLAYWRIGHT_SLOWMO=1000 npx playwright test"
 */

/**
 * ADVANCED RUNNING OPTIONS
 */

/**
 * Example 1: Run with custom timeout
 * npx playwright test --timeout=60000
 */

/**
 * Example 2: Run with custom output directory
 * npx playwright test --reporter=html --reporter-opt=outputFolder=./my-report
 */

/**
 * Example 3: Run tests in parallel with specific workers
 * npx playwright test --workers=4
 */

/**
 * Example 4: Run only failed tests
 * npx playwright test --only-changed
 */

/**
 * Example 5: Run with trace collection
 * npx playwright test --trace=on
 */

/**
 * DEBUGGING TECHNIQUES
 */

/**
 * 1. Use Inspector:
 *    npx playwright test --ui
 *    - Step through tests
 *    - Inspect elements
 *    - View network activity
 * 
 * 2. Use Debug Mode:
 *    npx playwright test --debug
 *    - Set breakpoints
 *    - Inspect state
 *    - Execute code in console
 * 
 * 3. Add Pause Statements:
 *    await page.pause();  // In your test
 * 
 * 4. Take Screenshots:
 *    await page.screenshot({ path: 'screenshot.png' });
 * 
 * 5. View Traces:
 *    npx playwright show-trace trace.zip
 */

/**
 * RECOMMENDED SCRIPTS FOR package.json
 * 
 * Add these to your package.json "scripts" section:
 */

export const recommendedScripts = {
  // Basic testing
  'test': 'playwright test',
  'test:watch': 'playwright test --watch',
  'test:debug': 'playwright test --debug --headed',
  'test:ui': 'playwright test --ui',
  
  // Specific test suites
  'test:e2e': 'playwright test tests/saucedemo.e2e.spec.ts',
  'test:smoke': 'playwright test --grep @smoke',
  'test:regression': 'playwright test --grep @regression',
  
  // Browser-specific tests
  'test:chrome': 'playwright test --project=chromium',
  'test:firefox': 'playwright test --project=firefox',
  'test:webkit': 'playwright test --project=webkit',
  
  // Reporting
  'test:report': 'playwright show-report',
  'test:codegen': 'playwright codegen https://www.saucedemo.com',
  
  // CI/CD
  'test:ci': 'CI=true playwright test',
};

/**
 * BEST PRACTICES FOR TEST EXECUTION
 */

export const bestPractices = {
  1: 'Run tests locally before pushing to CI/CD',
  2: 'Use --ui mode for debugging and development',
  3: 'Run full suite in CI/CD with multiple workers',
  4: 'Tag tests appropriately for selective execution',
  5: 'Take screenshots/traces on failures for debugging',
  6: 'Set reasonable timeouts for different environments',
  7: 'Use --headed mode when debugging flaky tests',
  8: 'Keep tests isolated - each should be runnable independently',
  9: 'Use Before/AfterEach hooks for setup/teardown',
  10: 'Monitor test execution time and optimize slow tests',
};

/**
 * ANALYZING TEST FAILURES
 * 
 * When tests fail:
 * 1. Check the HTML report: npx playwright show-report
 * 2. Look at screenshots and traces
 * 3. Review console logs in the report
 * 4. Check network requests tab
 * 5. Run the specific test in debug mode: npx playwright test -g "test name" --debug
 * 6. Verify test data (credentials, URLs) is correct
 * 7. Check if the application state changed (selectors, flows)
 * 8. Look for race conditions with proper waits
 */

export const testAnalysisChecklist = [
  'Is the selector still valid?',
  'Did the page layout change?',
  'Is the application responding?',
  'Do we need to add explicit waits?',
  'Is there a timing issue?',
  'Are credentials expired or changed?',
  'Is the environment accessible?',
  'Are there network issues?',
];
