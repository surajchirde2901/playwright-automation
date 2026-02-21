# Playwright POM Framework - Quick Start Guide

Welcome! This guide will help you get started with our professional Playwright Page Object Model (POM) framework.

## 📁 Project Structure

```
/Users/surajrajendrachirde/Practices/Playwright/
├── src/
│   ├── pages/                      # Page Object classes
│   │   ├── base.page.ts            # Base class with common methods
│   │   ├── login.page.ts           # Login page interactions
│   │   ├── inventory.page.ts       # Products/Shopping page
│   │   ├── cart.page.ts            # Shopping cart page
│   │   ├── checkout.page.ts        # Checkout process
│   │   └── confirmation.page.ts    # Order confirmation
│   ├── fixtures/
│   │   ├── pages.fixture.ts        # Initialize all pages
│   │   └── advanced.fixtures.ts    # Advanced patterns
│   └── utils/
│       ├── logger.ts               # Logging utility
│       └── test-data.ts            # Test data & credentials
├── tests/
│   ├── demo.spec.ts                # Demo tests
│   ├── example.spec.ts             # Example tests
│   └── saucedemo.e2e.spec.ts      # Main E2E test suite
├── playwright.config.ts            # Framework config
├── package.json
├── README.md                       # Full documentation
├── TEST_CONFIGURATION.md           # How to run tests
├── ERROR_HANDLING_GUIDE.md         # Debugging guide
└── QUICK_START.md                 # This file
```

## 🚀 Quick Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Install Browsers
```bash
npx playwright install
```

### 3. Run Your First Test
```bash
npx playwright test tests/saucedemo.e2e.spec.ts -g "Should complete full purchase flow"
```

## 🎯 Key Credentials

- **URL**: https://www.saucedemo.com
- **Username**: `standard_user`
- **Password**: `secret_sauce`

These are already configured in `src/utils/test-data.ts`

## 📖 Understanding the Framework

### Page Object Pattern

Instead of writing selectors directly in tests:

```typescript
// ❌ Without POM (Bad)
await page.fill('#user-name', 'standard_user');
await page.fill('#password', 'secret_sauce');
await page.click('#login-button');
```

We use Page Objects:

```typescript
// ✓ With POM (Good)
await pages.loginPage.loginAsStandardUser();
```

### File Organization

| File | Purpose |
|------|---------|
| `pages/base.page.ts` | Common methods like click(), fill(), getText() |
| `pages/*.page.ts` | Specific page - locators + page-specific methods |
| `fixtures/pages.fixture.ts` | Provides initialized page objects to tests |
| `tests/*.spec.ts` | Tests - uses page objects to interact with app |

## 💡 Common Test Patterns

### Pattern 1: Simple Login Test
```typescript
test('Login successfully', async ({ pages }) => {
  await pages.loginPage.navigateToLoginPage();
  await pages.loginPage.loginAsStandardUser();
  await pages.inventoryPage.verifyInventoryPageLoaded();
});
```

### Pattern 2: Add Products to Cart
```typescript
test('Add multiple products', async ({ pages }) => {
  await pages.loginPage.navigateToLoginPage();
  await pages.loginPage.loginAsStandardUser();
  
  const products = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];
  await pages.inventoryPage.addMultipleProductsToCart(products);
  await pages.inventoryPage.verifyCartItemCount(products.length);
});
```

### Pattern 3: Complete Purchase
```typescript
test('Complete purchase', async ({ pages }) => {
  // Login
  await pages.loginPage.navigateToLoginPage();
  await pages.loginPage.loginAsStandardUser();
  
  // Shop
  await pages.inventoryPage.addProductToCart('Sauce Labs Backpack');
  
  // Checkout
  await pages.inventoryPage.goToCart();
  await pages.cartPage.proceedToCheckout();
  await pages.checkoutPage.fillCheckoutInformation('John', 'Doe', '12345');
  await pages.checkoutPage.continueToStepTwo();
  await pages.checkoutPage.finishOrder();
  
  // Verify
  await pages.confirmationPage.verifyOrderCompleted();
});
```

## 🧪 Running Tests

### Run all tests
```bash
npx playwright test
```

### Run specific test file
```bash
npx playwright test tests/saucedemo.e2e.spec.ts
```

### Run test with pattern matching
```bash
npx playwright test -g "Should complete full purchase"
```

### Run with interactive UI (Recommended!)
```bash
npx playwright test --ui
```

### Run in headed mode (see browser)
```bash
npx playwright test --headed
```

### Run with debug mode
```bash
npx playwright test --debug
```

### View test report
```bash
npx playwright show-report
```

## 📝 Writing Your Own Test

### Step 1: Create a new test file
Create `tests/my-test.spec.ts`:

```typescript
import { test } from '@playwright/test';
import { Pages } from '../src/fixtures/pages.fixture';

test.describe('My Test Suite', () => {
  let pages: Pages;

  test.beforeEach(async ({ page }) => {
    pages = new Pages(page);
  });

  test('My first test', async () => {
    // Test code here
    await pages.loginPage.navigateToLoginPage();
  });
});
```

### Step 2: Use page objects
Each page object provides methods like:
- `login()`
- `addProductToCart()`
- `verifyCartPageLoaded()`
- And many more...

### Step 3: Run your test
```bash
npx playwright test tests/my-test.spec.ts
```

## 🔍 Debugging Tests

### Use UI Mode (Best for debugging!)
```bash
npx playwright test --ui
```

This lets you:
- Step through test line by line
- Inspect DOM elements
- See network requests
- View console messages
- Interact with the page

### Add Logging
```typescript
await pages.loginPage.navigateToLoginPage();
// Logger automatically logs this action with timestamp
```

### Take Screenshots
```typescript
await pages.loginPage.takeScreenshot('login-page');
```

## 📚 Available Page Methods

### LoginPage
- `navigateToLoginPage()` - Go to login
- `login(username, password)` - Login with credentials
- `loginAsStandardUser()` - Login with demo user
- `getErrorMessage()` - Get error text
- `verifyLoginPageLoaded()` - Verify page loaded

### InventoryPage
- `addProductToCart(name)` - Add single product
- `addMultipleProductsToCart(names)` - Add multiple
- `removeProductFromCart(name)` - Remove product
- `getProductCount()` - Total products available
- `getAllProductNames()` - List all products
- `goToCart()` - Navigate to cart
- `getCartItemCount()` - Items in cart badge
- `getProductPrice(name)` - Get product price
- `sortProducts(option)` - Sort products

### CartPage
- `getCartItems()` - All items in cart
- `getCartItemsCount()` - Number of items
- `verifyProductInCart(name)` - Check if product exists
- `removeProductFromCart(name)` - Remove item
- `continueShopping()` - Return to products
- `proceedToCheckout()` - Start checkout

### CheckoutPage
- `fillCheckoutInformation(firstName, lastName, zip)` - Fill info
- `continueToStepTwo()` - Proceed to review
- `getItemTotal()` - Subtotal price
- `getTaxAmount()` - Tax amount
- `getTotalPrice()` - Final total
- `finishOrder()` - Complete purchase

### ConfirmationPage
- `verifyOrderCompleted()` - Check success
- `getConfirmationMessage()` - Get message text
- `backToProducts()` - Return to shop
- `logout()` - Logout user

## ✨ Best Practices

1. **Keep tests focused** - Each test should test one thing
2. **Use page objects** - Don't write selectors in tests
3. **Use meaningful assertions** - Make error messages clear
4. **Isolate tests** - No test should depend on another
5. **Use explicit waits** - Not hardcoded timeouts
6. **Centralize data** - Use TestData class for constants
7. **Log important steps** - Helps with debugging
8. **Clean up after tests** - Leave no state behind

## 🐛 Troubleshooting

### Test times out
```typescript
// Add explicit wait
await pages.inventoryPage.waitForElement('.product-name', 10000);
```

### Element not found
- Check if selector is correct
- Verify page loaded completely
- Use `--ui` mode to inspect

### Login fails
- Verify credentials in `src/utils/test-data.ts`
- Check if login page structure changed
- Run in `--headed --debug` mode

### Flaky tests (sometimes pass, sometimes fail)
- Add explicit waits
- Wait for network to settle
- Check for animations

## 📞 Getting Help

1. **Read the full README.md** - Complete documentation
2. **Check ERROR_HANDLING_GUIDE.md** - Debugging tips
3. **Check TEST_CONFIGURATION.md** - How to run tests
4. **Use `--ui` mode** - Interactive debugging
5. **Check test report** - `npx playwright show-report`

## 🎓 Learning Path

1. ✅ Understand project structure (you are here!)
2. 📖 Read the [README.md](./README.md)
3. 🧪 Run existing tests with `--ui`
4. ✍️ Write your first test
5. 🐛 Debug with `--debug` mode
6. 📚 Read [ERROR_HANDLING_GUIDE.md](./ERROR_HANDLING_GUIDE.md)
7. 🚀 Build advanced fixtures

## 🎯 Next Steps

1. **Run the E2E test**:
   ```bash
   npx playwright test tests/saucedemo.e2e.spec.ts --headed
   ```

2. **Explore the test file**:
   - Open `tests/saucedemo.e2e.spec.ts`
   - See different test scenarios

3. **Try UI mode**:
   ```bash
   npx playwright test --ui
   ```

4. **Write your own test**:
   - Create `tests/my-test.spec.ts`
   - Use page objects
   - Run it!

## 📊 Project Stats

- **Page Objects**: 6 (Base + 5 specific)
- **Test Files**: 3 (demo, example, e2e)
- **Test Cases**: 12+ comprehensive scenarios
- **Locator**: 50+ CSS selectors
- **Methods**: 100+ reusable methods

## 🏆 Framework Highlights

✨ **Professional Quality**
- Industry best practices
- Production-ready code
- Well-documented
- Maintainable structure

🔧 **Extensible**
- Easy to add new pages
- Add new tests anytime
- Reuse existing methods
- Create custom fixtures

🎯 **Complete Example**
- Full E2E workflow
- Login to logout
- All main features
- Real-world scenarios

Good luck! Happy testing! 🚀
