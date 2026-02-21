# 📑 Project Files Index & Guide

Complete reference guide for all files in the Playwright POM Framework.

## 📂 Directory Structure with File Descriptions

### `/src/pages/` - Page Object Classes

These classes represent each page of the application and encapsulate all interactions with that page.

#### **base.page.ts** (1000 lines)
**Purpose**: Base page class with common functionality
**Key Methods**:
- `goto(url)` - Navigate to URL
- `fillText(locator, text)` - Fill input fields
- `click(locator)` - Click elements
- `getText(locator)` - Get element text
- `isVisible(locator)` - Check visibility
- `waitForElement(locator, timeout)` - Explicit waits
- `verifyElementContainsText(locator, text)` - Assertions
- `takeScreenshot(name)` - Screenshot capture

**Extends**: No parent class
**Used By**: All other page objects inherit from this

---

#### **login.page.ts** (80 lines)
**Purpose**: Handle login page interactions
**Key Methods**:
- `navigateToLoginPage()` - Go to login page
- `login(username, password)` - Login with credentials
- `loginAsStandardUser()` - Login with demo account
- `getErrorMessage()` - Get error text
- `isErrorMessageDisplayed()` - Check error visibility
- `verifyLoginPageLoaded()` - Verify page loaded

**How to Use**:
```typescript
await pages.loginPage.navigateToLoginPage();
await pages.loginPage.loginAsStandardUser();
```

**Locators Used**:
- `#user-name` - Username input
- `#password` - Password input
- `#login-button` - Login button
- `[data-test="error"]` - Error message

---

#### **inventory.page.ts** (150 lines)
**Purpose**: Handle products listing and shopping interactions
**Key Methods**:
- `verifyInventoryPageLoaded()` - Verify products page
- `getAllProductNames()` - Get all product names
- `getProductCount()` - Get total products
- `addProductToCart(productName)` - Add single product
- `addMultipleProductsToCart(names)` - Add multiple products
- `removeProductFromCart(productName)` - Remove product
- `getCartItemCount()` - Get cart badge count
- `verifyCartItemCount(count)` - Verify item count
- `sortProducts(option)` - Sort products
- `goToCart()` - Navigate to cart
- `getProductPrice(productName)` - Get product price

**How to Use**:
```typescript
await pages.inventoryPage.addProductToCart('Sauce Labs Backpack');
await pages.inventoryPage.verifyCartItemCount(1);
```

**Locators Used**:
- `.title` - Page title
- `.inventory_list` - Products list
- `.inventory_item` - Individual product
- `.inventory_item_name` - Product name
- `.inventory_item_price` - Product price
- `[data-test*="add-to-cart"]` - Add to cart button
- `.shopping_cart_badge` - Cart item count badge
- `.shopping_cart_link` - Cart link

---

#### **cart.page.ts** (120 lines)
**Purpose**: Handle shopping cart operations
**Key Methods**:
- `verifyCartPageLoaded()` - Verify cart page
- `getCartItems()` - Get all items in cart
- `getCartItemsCount()` - Get number of items
- `verifyProductInCart(productName)` - Check item exists
- `verifyProductNotInCart(productName)` - Check item removed
- `removeProductFromCart(productName)` - Remove item
- `getProductPriceInCart(productName)` - Get item price
- `continueShopping()` - Return to products
- `proceedToCheckout()` - Go to checkout
- `verifyCartIsEmpty()` - Verify empty cart

**How to Use**:
```typescript
await pages.cartPage.proceedToCheckout();
await pages.cartPage.verifyProductInCart('Sauce Labs Backpack');
```

**Locators Used**:
- `.title` - Page title
- `.cart_item` - Cart item
- `.inventory_item_name` - Item name
- `.inventory_item_price` - Item price
- `.cart_quantity` - Item quantity
- `[data-test*="remove"]` - Remove button
- `#continue-shopping` - Continue shopping
- `#checkout` - Checkout button

---

#### **checkout.page.ts** (140 lines)
**Purpose**: Handle checkout process (Step 1: Info, Step 2: Review)
**Key Methods**:
- `verifyCheckoutStepOne()` - Verify checkout form
- `fillCheckoutInformation(firstName, lastName, postalCode)` - Fill form
- `continueToStepTwo()` - Go to review
- `verifyCheckoutStepTwo()` - Verify review page
- `getItemTotal()` - Get subtotal
- `getTaxAmount()` - Get tax
- `getTotalPrice()` - Get total
- `finishOrder()` - Complete checkout
- `cancel()` - Cancel checkout
- `getErrorMessage()` - Get validation error
- `verifyErrorMessageDisplayed()` - Check error display

**How to Use**:
```typescript
await pages.checkoutPage.fillCheckoutInformation('John', 'Doe', '12345');
await pages.checkoutPage.continueToStepTwo();
const total = await pages.checkoutPage.getTotalPrice();
```

**Locators Used**:
- `#first-name` - First name input
- `#last-name` - Last name input
- `#postal-code` - Postal code input
- `#continue` - Continue button
- `#cancel` - Cancel button
- `.summary_subtotal_label` - Subtotal
- `.summary_tax_label` - Tax
- `.summary_total_label` - Total
- `#finish` - Finish button

---

#### **confirmation.page.ts** (90 lines)
**Purpose**: Handle order confirmation and logout
**Key Methods**:
- `verifyOrderCompleted()` - Verify order success
- `getConfirmationMessage()` - Get confirmation text
- `backToProducts()` - Return to shopping
- `openMenu()` - Open side menu
- `logout()` - Logout user

**How to Use**:
```typescript
await pages.confirmationPage.verifyOrderCompleted();
await pages.confirmationPage.logout();
```

**Locators Used**:
- `.title` - Page title
- `.complete-header` - Confirmation header
- `.complete-text` - Confirmation message
- `#back-to-products` - Back button
- `#react-burger-menu-btn` - Menu button
- `#logout_sidebar_link` - Logout link

---

### `/src/fixtures/` - Test Fixtures

These provide page objects and helper functions to tests.

#### **pages.fixture.ts** (30 lines)
**Purpose**: Provide initialized page objects to tests
**Exports**:
- `Pages` class with properties:
  - `loginPage` - LoginPage instance
  - `inventoryPage` - InventoryPage instance
  - `cartPage` - CartPage instance
  - `checkoutPage` - CheckoutPage instance
  - `confirmationPage` - ConfirmationPage instance

**How to Use**:
```typescript
const pages = new Pages(page);
await pages.loginPage.loginAsStandardUser();
```

---

#### **advanced.fixtures.ts** (400 lines)
**Purpose**: Advanced patterns and custom fixtures
**Includes**:
- Custom test fixture with `pages` and `authenticatedPage`
- Test hooks (beforeAll, afterAll, beforeEach, afterEach)
- Page state assertion helpers
- Performance assertion helpers
- Code examples for advanced patterns

**How to Use**:
```typescript
export const test = base.extend({...});

test('with authenticatedPage', async ({ authenticatedPage }) => {
  // Already logged in
});
```

---

### `/src/utils/` - Utility Classes

Reusable utilities for tests.

#### **logger.ts** (25 lines)
**Purpose**: Centralized logging utility
**Methods**:
- `Logger.info(message)` - Info level
- `Logger.error(message, error)` - Error level
- `Logger.warn(message)` - Warning level
- `Logger.debug(message)` - Debug level

**Features**:
- Timestamp for each log
- Color-coded by level

**How to Use**:
```typescript
Logger.info('Starting test');
Logger.error('Test failed', error);
```

---

#### **test-data.ts** (30 lines)
**Purpose**: Centralized test data and constants
**Contains**:
- `BASE_URL` - Application URL
- `STANDARD_USER` - Test username
- `STANDARD_PASSWORD` - Test password
- Product names and prices

**How to Use**:
```typescript
await pages.loginPage.login(TestData.STANDARD_USER, TestData.STANDARD_PASSWORD);
await pages.inventoryPage.addProductToCart(TestData.BACKPACK);
```

---

### `/tests/` - Test Specifications

Test files that use page objects.

#### **saucedemo.e2e.spec.ts** (400+ lines) ⭐ MAIN TEST FILE
**Purpose**: Comprehensive E2E test suite (12+ test cases)

**Test Cases**:
1. `Should complete successful login with valid credentials` (20 lines)
2. `Should display products on inventory page` (15 lines)
3. `Should add single product to cart` (15 lines)
4. `Should add multiple products to cart` (15 lines)
5. `Should view cart and verify products` (20 lines)
6. `Should remove product from cart` (20 lines)
7. `Should continue shopping from cart` (15 lines)
8. `Should proceed to checkout with valid information` (25 lines)
9. `Should view checkout summary with prices` (20 lines)
10. `Should complete full purchase flow end to end` (80 lines) ⭐ COMPREHENSIVE
11. `Should handle empty cart checkout` (15 lines)
12. `Should sort products by different criteria` (15 lines)

**Structure**:
```typescript
test.describe('Sauce Demo - End to End Tests', () => {
  let pages: Pages;

  test.beforeEach(async ({ page }) => {
    pages = new Pages(page);
  });

  test('test name', async () => {
    // Test code
  });
});
```

---

#### **demo.spec.ts**
**Purpose**: Demo test file (provided in initial project)

---

#### **example.spec.ts**
**Purpose**: Example tests (provided in initial project)

---

### `/` - Configuration & Documentation Files

#### **playwright.config.ts**
- Playwright test configuration
- Browser settings (Chrome, Firefox, Safari)
- Test timeout: 30s (can be increased)
- Reporters: HTML
- Trace collection on retry

---

#### **package.json**
- Project metadata
- Dependencies: `@playwright/test`, `@types/node`
- Scripts: (can be added for shortcuts)

---

### 📚 Documentation Files

#### **README.md** (250+ lines)
**Best For**: Complete API reference
**Contains**:
- Full framework documentation
- All page object methods
- Setup instructions
- Running tests guide
- Best practices
- Code examples
- Troubleshooting

---

#### **QUICK_START.md** (200 lines)
**Best For**: Get started in 5 minutes
**Contains**:
- Quick setup (3 steps)
- Common test patterns (3 examples)
- Running tests commands
- Available page methods
- Best practices checklist
- Learning path

---

#### **TEST_CONFIGURATION.md** (150 lines)
**Best For**: How to run tests
**Contains**:
- All test running commands
- Test patterns and scenarios
- Debugging techniques
- Environment configuration
- Recommended npm scripts
- Best practices for execution

---

#### **ERROR_HANDLING_GUIDE.md** (250+ lines)
**Best For**: Debugging and troubleshooting
**Contains**:
- Common issues and solutions
- Debugging techniques
- Error handling patterns
- Best practices checklist
- Debugging workflow
- Useful commands

---

#### **FRAMEWORK_OVERVIEW.md** (200 lines)
**Best For**: High-level project overview
**Contains**:
- Complete structure diagram
- Feature summary
- Code statistics
- What makes it professional
- Next steps
- Pro tips

---

#### **PROJECT_FILES_INDEX.md** (This file)
**Best For**: Finding what you need
**Contains**:
- File descriptions
- Location and purpose of every file
- Line counts and methods
- How to use each file
- Key locators
- Code examples

---

## 📊 Quick Statistics

| Category | Count |
|----------|-------|
| Page Objects | 6 |
| Test Files | 3 |
| Test Cases | 12+ |
| Reusable Methods | 52+ |
| Unique Locators | 50+ |
| Documentation Files | 5 |
| Utility Classes | 2 |
| Total TypeScript Files | 12 |
| Total Lines of Code | 1500+ |
| Documentation Lines | 1000+ |
| Code Examples | 30+ |

## 🎯 File Relationship Diagram

```
playwright.config.ts
├── Package.json (dependencies)
│
└── tests/
    ├── saucedemo.e2e.spec.ts ⭐ MAIN
    │   └── uses → src/fixtures/pages.fixture.ts
    │       ├── LoginPage (login.page.ts)
    │       ├── InventoryPage (inventory.page.ts)
    │       ├── CartPage (cart.page.ts)
    │       ├── CheckoutPage (checkout.page.ts)
    │       └── ConfirmationPage (confirmation.page.ts)
    │           └── extends → BasePage (base.page.ts)
    │               └── uses → Logger (logger.ts)
    └── utils/
        ├── TestData (test-data.ts)
        └── Logger (logger.ts)

Documentation/
├── README.md (Complete reference)
├── QUICK_START.md (Getting started)
├── TEST_CONFIGURATION.md (How to run)
├── ERROR_HANDLING_GUIDE.md (Debugging)
├── FRAMEWORK_OVERVIEW.md (Overview)
└── PROJECT_FILES_INDEX.md (This file)
```

## 🚀 Getting Started with Each File Type

### Want to run tests?
→ See **TEST_CONFIGURATION.md** or **QUICK_START.md**

### Want to understand page objects?
→ Check **README.md** → then look at `/src/pages/`

### Want to write new tests?
→ Use **QUICK_START.md** as template, follow pattern in `saucedemo.e2e.spec.ts`

### Want to debug failing test?
→ See **ERROR_HANDLING_GUIDE.md**

### Want to understand architecture?
→ Read **FRAMEWORK_OVERVIEW.md**

### Want to find a specific method?
→ Check the page object file in `/src/pages/`

## 📝 File Naming Conventions

| Pattern | Example | Purpose |
|---------|---------|---------|
| `*.page.ts` | `login.page.ts` | Page object files |
| `*.fixture.ts` | `pages.fixture.ts` | Test fixtures |
| `*.spec.ts` | `saucedemo.e2e.spec.ts` | Test files |
| `*.ts` | `logger.ts` | Utility files |
| `*.md` | `README.md` | Documentation |
| `*.config.ts` | `playwright.config.ts` | Configuration |
| `*.json` | `package.json` | Meta files |

## 🎓 Recommended Reading Order

1. **QUICK_START.md** (5 min) - Get it running
2. **FRAMEWORK_OVERVIEW.md** (10 min) - Understand structure
3. **tests/saucedemo.e2e.spec.ts** (20 min) - See tests
4. **src/pages/base.page.ts** (10 min) - Understand base
5. **README.md** (30 min) - Deep dive
6. **ERROR_HANDLING_GUIDE.md** (20 min) - Debugging skills

Total: ~95 minutes to become proficient!

---

**Need to find something specific? Use Ctrl+F to search this file!** 🔍
