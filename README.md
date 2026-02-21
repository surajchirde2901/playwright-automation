# Playwright Page Object Model Framework - Sauce Demo

A professional, industry-standard Playwright automation framework demonstrating the Page Object Model (POM) pattern with best practices for testing the Sauce Demo application.

## Framework Architecture

```
project-root/
├── src/
│   ├── pages/
│   │   ├── base.page.ts                 # Base page class with common methods
│   │   ├── login.page.ts                # Login page object
│   │   ├── inventory.page.ts            # Products/Inventory page object
│   │   ├── cart.page.ts                 # Shopping cart page object
│   │   ├── checkout.page.ts             # Checkout page object
│   │   └── confirmation.page.ts         # Order confirmation page object
│   ├── fixtures/
│   │   └── pages.fixture.ts             # Pages fixture for test initialization
│   └── utils/
│       ├── logger.ts                    # Logging utility
│       └── test-data.ts                 # Test data and constants
├── tests/
│   ├── demo.spec.ts                     # Existing demo tests
│   ├── example.spec.ts                  # Existing example tests
│   └── saucedemo.e2e.spec.ts           # Complete E2E test suite
├── playwright.config.ts                 # Playwright configuration
└── package.json                         # Project dependencies
```

## Key Features

### 1. **Page Object Model (POM)**
- Each page is represented as a separate class
- All locators and page-specific methods are encapsulated in page classes
- Tests interact with pages through clear, reusable methods
- Promotes maintainability and reduces code duplication

### 2. **Base Page Class**
Provides common functionality used across all pages:
- Navigation methods
- Element interaction (click, fill, getText, etc.)
- Waits and visibility checks
- Screenshot capture
- Verification helpers

### 3. **Pages Included**

#### **LoginPage**
- `navigateToLoginPage()` - Navigate to login page
- `login(username, password)` - Login with credentials
- `loginAsStandardUser()` - Login with standard user
- `getErrorMessage()` - Get error message text
- `verifyLoginPageLoaded()` - Verify login page is displayed

#### **InventoryPage**
- `verifyInventoryPageLoaded()` - Verify products page loaded
- `getAllProductNames()` - Get all product names
- `getProductCount()` - Get total product count
- `addProductToCart(productName)` - Add single product
- `addMultipleProductsToCart(productNames)` - Add multiple products
- `removeProductFromCart(productName)` - Remove product
- `getCartItemCount()` - Get items in cart
- `sortProducts(sortOption)` - Sort products
- `goToCart()` - Navigate to cart page
- `getProductPrice(productName)` - Get product price

#### **CartPage**
- `verifyCartPageLoaded()` - Verify cart page
- `getCartItems()` - Get all items in cart
- `getCartItemsCount()` - Get number of items
- `verifyProductInCart(productName)` - Verify product exists
- `verifyProductNotInCart(productName)` - Verify product doesn't exist
- `removeProductFromCart(productName)` - Remove product
- `getProductPriceInCart(productName)` - Get item price
- `continueShopping()` - Continue shopping
- `proceedToCheckout()` - Go to checkout
- `verifyCartIsEmpty()` - Verify empty cart

#### **CheckoutPage**
- `verifyCheckoutStepOne()` - Verify checkout info page
- `fillCheckoutInformation(firstName, lastName, postalCode)` - Fill checkout form
- `continueToStepTwo()` - Proceed to summary
- `verifyCheckoutStepTwo()` - Verify checkout summary
- `getItemTotal()` - Get item subtotal
- `getTaxAmount()` - Get tax
- `getTotalPrice()` - Get total
- `finishOrder()` - Complete order
- `cancel()` - Cancel checkout

#### **ConfirmationPage**
- `verifyOrderCompleted()` - Verify order success
- `getConfirmationMessage()` - Get confirmation text
- `backToProducts()` - Return to products
- `openMenu()` - Open side menu
- `logout()` - Logout

### 4. **Utilities**

#### **Logger**
Centralized logging with timestamp and level:
- `Logger.info(message)` - Info level
- `Logger.error(message, error)` - Error level
- `Logger.warn(message)` - Warning level
- `Logger.debug(message)` - Debug level

#### **TestData**
Centralized test data management:
- Base URL
- Login credentials
- Product names and prices

## Test Credentials

| Field | Value |
|-------|-------|
| Username | `standard_user` |
| Password | `secret_sauce` |
| URL | `https://www.saucedemo.com` |

## Test Suite Overview

The `saucedemo.e2e.spec.ts` includes comprehensive test cases:

### Individual Feature Tests
- ✅ Successful login
- ✅ Product display verification
- ✅ Single product addition
- ✅ Multiple product addition
- ✅ Cart viewing
- ✅ Product removal
- ✅ Continue shopping
- ✅ Checkout process
- ✅ Pricing verification
- ✅ Empty cart handling
- ✅ Product sorting

### Complete End-to-End Test
- Full login flow
- Shopping with 4 products
- Cart validation
- Complete checkout with customer info
- Order confirmation
- Logout

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Install Dependencies
```bash
npm install
```

### Install Playwright Browsers
```bash
npx playwright install
```

## Running Tests

### Run all tests
```bash
npx playwright test
```

### Run specific test file
```bash
npx playwright test tests/saucedemo.e2e.spec.ts
```

### Run single test
```bash
npx playwright test -g "Should complete full purchase flow"
```

### Run with UI mode (interactive debugging)
```bash
npx playwright test --ui
```

### Run with headed mode (see browser)
```bash
npx playwright test --headed
```

### Run specific browser
```bash
npx playwright test --project=chromium
```

### Generate HTML report
```bash
npx playwright test
npx playwright show-report
```

## Best Practices Implemented

### 1. **Separation of Concerns**
- Tests contain only test logic
- Page classes contain locators and interactions
- Utils contain reusable data and helpers

### 2. **Reusable Methods**
- Base page provides common functionality
- Page methods are granular and reusable
- Methods follow single responsibility principle

### 3. **Maintainability**
- Centralized locators in page classes
- Locator changes require updates in one place only
- Clear naming conventions for methods and variables

### 4. **Scalability**
- Easy to add new pages and tests
- Base page class extensible for common features
- Fixture pattern allows easy initialization

### 5. **Error Handling & Logging**
- Comprehensive logging for debugging
- Clear error messages
- Screenshots on failures (configurable)

### 6. **Test Data Management**
- Centralized test data in TestData class
- Easy to update credentials or constants
- Reduces hardcoding in tests

### 7. **Assertions & Verification**
- Clear assertions with meaningful messages
- Separate verification methods
- Validates both positive and negative cases

## Code Example

### Before POM (Anti-pattern)
```typescript
test('login and add to cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  // ... more direct selectors and interactions
});
```

### After POM (Best Practice)
```typescript
test('login and add to cart', async ({ page }) => {
  const pages = new Pages(page);
  
  await pages.loginPage.navigateToLoginPage();
  await pages.loginPage.loginAsStandardUser();
  await pages.inventoryPage.verifyInventoryPageLoaded();
  await pages.inventoryPage.addProductToCart('Sauce Labs Backpack');
});
```

## Extending the Framework

### Adding a New Page Object

1. Create a new page class extending `BasePage`:
```typescript
// src/pages/wishlist.page.ts
export class WishlistPage extends BasePage {
  private readonly wishlistItem = '.wishlist-item';
  
  async addToWishlist(itemName: string): Promise<void> {
    // Implementation
  }
}
```

2. Add to `Pages.fixture.ts`:
```typescript
readonly wishlistPage: WishlistPage;

constructor(page: Page) {
  this.wishlistPage = new WishlistPage(page);
}
```

3. Use in tests:
```typescript
await pages.wishlistPage.addToWishlist('Product Name');
```

### Adding New Test Data
```typescript
// src/utils/test-data.ts
export class TestData {
  static readonly NEW_PRODUCT = 'New Product Name';
  static readonly NEW_PRICE = '$99.99';
}
```

## Configuration

Edit `playwright.config.ts` to customize:
- Test timeout
- Retry strategy
- Reporters (HTML, JSON, JUnit, etc.)
- Browser configuration
- Test directory
- Screenshot/video capture options

## Troubleshooting

### Tests fail with "element not found"
- Check if selectors are correct on current page
- Add explicit waits if needed
- Verify page content loads before interaction

### Authentication issues
- Verify credentials in TestData class
- Check if login flow has changed
- Review error messages in test output

### Timeout errors
- Increase timeout in `waitForElement()` method
- Check network conditions
- Verify application responsiveness

## Performance Tips

- Use `--workers=4` for parallel execution
- Run tests in headless mode for CI/CD
- Use `--grep` to run specific test patterns
- Enable trace only for failed tests

## CI/CD Integration

Update `playwright.config.ts` for CI environment:
```typescript
export default defineConfig({
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  // ... other config
});
```

## Resources

- [Playwright Official Docs](https://playwright.dev/)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)
- [Sauce Demo](https://www.saucedemo.com)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)

## License

ISC

## Author

Created as a professional example of Playwright POM Framework
