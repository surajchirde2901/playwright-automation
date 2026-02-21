import { test, expect } from '@playwright/test';
import { Pages } from '../src/fixtures/pages.fixture';
import { TestData } from '../src/utils/test-data';

/**
 * End-to-End Test Suite for Sauce Demo
 * This test suite demonstrates the Page Object Model pattern with best practices
 * It covers the complete user journey from login to order completion
 */

test.describe('Sauce Demo - End to End Tests', () => {
  let pages: Pages;

  test.beforeEach(async ({ page }) => {
    // Initialize pages fixture for each test
    pages = new Pages(page);
  });

  test('Should complete successful login with valid credentials', async () => {
    // Navigate to login page
    await pages.loginPage.navigateToLoginPage();
    await pages.loginPage.verifyLoginPageLoaded();

    // Perform login
    await pages.loginPage.loginAsStandardUser();

    // Verify successful login by checking inventory page
    await pages.inventoryPage.verifyInventoryPageLoaded();
  });

  test('Should display products on inventory page', async () => {
    // Login
    await pages.loginPage.navigateToLoginPage();
    await pages.loginPage.loginAsStandardUser();

    // Verify products are displayed
    await pages.inventoryPage.verifyInventoryPageLoaded();
    const productCount = await pages.inventoryPage.getProductCount();
    expect(productCount).toBeGreaterThan(0);

    const products = await pages.inventoryPage.getAllProductNames();
    expect(products.length).toBe(productCount);
    console.log(`Total products available: ${productCount}`);
    console.log(`Products: ${products.join(', ')}`);
  });

  test('Should add single product to cart', async () => {
    // Login
    await pages.loginPage.navigateToLoginPage();
    await pages.loginPage.loginAsStandardUser();
    await pages.inventoryPage.verifyInventoryPageLoaded();

    // Add product to cart
    const productName = TestData.BACKPACK;
    await pages.inventoryPage.addProductToCart(productName);

    // Verify cart count
    await pages.inventoryPage.verifyCartItemCount(1);

    // Get product price
    const price = await pages.inventoryPage.getProductPrice(productName);
    expect(price).toContain('$');
    console.log(`Added ${productName} at price ${price}`);
  });

  test('Should add multiple products to cart', async () => {
    // Login
    await pages.loginPage.navigateToLoginPage();
    await pages.loginPage.loginAsStandardUser();
    await pages.inventoryPage.verifyInventoryPageLoaded();

    // Add multiple products
    const productsToAdd = [
      TestData.BACKPACK,
      TestData.BIKE_LIGHT,
      TestData.T_SHIRT,
    ];

    await pages.inventoryPage.addMultipleProductsToCart(productsToAdd);

    // Verify cart count
    await pages.inventoryPage.verifyCartItemCount(productsToAdd.length);
    console.log(`Successfully added ${productsToAdd.length} products to cart`);
  });

  test('Should view cart and verify products', async () => {
    // Login
    await pages.loginPage.navigateToLoginPage();
    await pages.loginPage.loginAsStandardUser();

    // Add products to cart
    const productsToAdd = [TestData.BACKPACK, TestData.BIKE_LIGHT];
    await pages.inventoryPage.addMultipleProductsToCart(productsToAdd);

    // Navigate to cart
    await pages.inventoryPage.goToCart();
    await pages.cartPage.verifyCartPageLoaded();

    // Verify products in cart
    const cartItems = await pages.cartPage.getCartItems();
    expect(cartItems.length).toBe(productsToAdd.length);

    for (const product of productsToAdd) {
      await pages.cartPage.verifyProductInCart(product);
    }

    console.log(`Cart contains ${cartItems.length} items as expected`);
  });

  test('Should remove product from cart', async () => {
    // Login
    await pages.loginPage.navigateToLoginPage();
    await pages.loginPage.loginAsStandardUser();

    // Add products
    const productsToAdd = [TestData.BACKPACK, TestData.BIKE_LIGHT, TestData.T_SHIRT];
    await pages.inventoryPage.addMultipleProductsToCart(productsToAdd);

    // Go to cart
    await pages.inventoryPage.goToCart();
    await pages.cartPage.verifyCartPageLoaded();

    // Remove one product
    const productToRemove = TestData.BIKE_LIGHT;
    await pages.cartPage.removeProductFromCart(productToRemove);

    // Verify product is removed
    await pages.cartPage.verifyProductNotInCart(productToRemove);

    // Verify remaining product count
    const remainingItems = await pages.cartPage.getCartItemsCount();
    expect(remainingItems).toBe(productsToAdd.length - 1);

    console.log(`Successfully removed ${productToRemove} from cart`);
  });

  test('Should continue shopping from cart', async () => {
    // Login
    await pages.loginPage.navigateToLoginPage();
    await pages.loginPage.loginAsStandardUser();

    // Add product
    await pages.inventoryPage.addProductToCart(TestData.BACKPACK);

    // Go to cart
    await pages.inventoryPage.goToCart();
    await pages.cartPage.verifyCartPageLoaded();

    // Continue shopping
    await pages.cartPage.continueShopping();

    // Verify back on inventory page
    await pages.inventoryPage.verifyInventoryPageLoaded();
    console.log('Successfully returned to shopping page from cart');
  });

  test('Should proceed to checkout with valid information', async () => {
    // Login
    await pages.loginPage.navigateToLoginPage();
    await pages.loginPage.loginAsStandardUser();

    // Add products
    await pages.inventoryPage.addProductToCart(TestData.BACKPACK);
    await pages.inventoryPage.addProductToCart(TestData.T_SHIRT);

    // Go to cart
    await pages.inventoryPage.goToCart();
    await pages.cartPage.verifyCartPageLoaded();

    // Proceed to checkout
    await pages.cartPage.proceedToCheckout();
    await pages.checkoutPage.verifyCheckoutStepOne();

    // Fill checkout information
    const firstName = 'John';
    const lastName = 'Doe';
    const postalCode = '12345';

    await pages.checkoutPage.fillCheckoutInformation(
      firstName,
      lastName,
      postalCode
    );

    // Continue to step two
    await pages.checkoutPage.continueToStepTwo();
    await pages.checkoutPage.verifyCheckoutStepTwo();

    console.log(`Checkout information filled: ${firstName} ${lastName} ${postalCode}`);
  });

  test('Should view checkout summary with prices', async () => {
    // Login
    await pages.loginPage.navigateToLoginPage();
    await pages.loginPage.loginAsStandardUser();

    // Add products
    const productsToAdd = [TestData.BACKPACK, TestData.BIKE_LIGHT];
    await pages.inventoryPage.addMultipleProductsToCart(productsToAdd);

    // Go to cart and checkout
    await pages.inventoryPage.goToCart();
    await pages.cartPage.proceedToCheckout();

    // Fill and continue checkout
    await pages.checkoutPage.fillCheckoutInformation('Jane', 'Smith', '54321');
    await pages.checkoutPage.continueToStepTwo();

    // Verify pricing information
    const itemTotal = await pages.checkoutPage.getItemTotal();
    const tax = await pages.checkoutPage.getTaxAmount();
    const total = await pages.checkoutPage.getTotalPrice();

    expect(itemTotal).toContain('$');
    expect(tax).toContain('$');
    expect(total).toContain('$');

    console.log(`Item Total: ${itemTotal}`);
    console.log(`Tax: ${tax}`);
    console.log(`Total: ${total}`);
  });

  test('Should complete full purchase flow end to end', async () => {
    // ====== LOGIN ======
    await pages.loginPage.navigateToLoginPage();
    await pages.loginPage.verifyLoginPageLoaded();
    console.log('✓ Login page loaded');

    await pages.loginPage.loginAsStandardUser();
    console.log('✓ Login successful');

    // ====== SHOPPING ======
    await pages.inventoryPage.verifyInventoryPageLoaded();
    console.log('✓ Inventory page loaded');

    const productsToAdd = [
      TestData.BACKPACK,
      TestData.BIKE_LIGHT,
      TestData.T_SHIRT,
      TestData.ONESIE,
    ];

    await pages.inventoryPage.addMultipleProductsToCart(productsToAdd);
    console.log(`✓ Added ${productsToAdd.length} products to cart`);

    // Verify cart count
    await pages.inventoryPage.verifyCartItemCount(productsToAdd.length);
    console.log('✓ Cart item count verified');

    // ====== SHOPPING CART ======
    await pages.inventoryPage.goToCart();
    await pages.cartPage.verifyCartPageLoaded();
    console.log('✓ Cart page loaded');

    const cartItems = await pages.cartPage.getCartItems();
    expect(cartItems.length).toBe(productsToAdd.length);
    console.log(`✓ Cart contains ${cartItems.length} items`);

    // Verify each product in cart
    for (const product of productsToAdd) {
      await pages.cartPage.verifyProductInCart(product);
    }
    console.log('✓ All products verified in cart');

    // ====== CHECKOUT ======
    await pages.cartPage.proceedToCheckout();
    await pages.checkoutPage.verifyCheckoutStepOne();
    console.log('✓ Checkout step 1 loaded');

    // Fill shipping information
    const customerInfo = {
      firstName: 'Suraj',
      lastName: 'Rajendran',
      postalCode: '560001',
    };

    await pages.checkoutPage.fillCheckoutInformation(
      customerInfo.firstName,
      customerInfo.lastName,
      customerInfo.postalCode
    );
    console.log(`✓ Checkout information filled: ${customerInfo.firstName} ${customerInfo.lastName}`);

    // Proceed to checkout overview
    await pages.checkoutPage.continueToStepTwo();
    await pages.checkoutPage.verifyCheckoutStepTwo();
    console.log('✓ Checkout step 2 (Overview) loaded');

    // Verify pricing
    const itemTotal = await pages.checkoutPage.getItemTotal();
    const tax = await pages.checkoutPage.getTaxAmount();
    const total = await pages.checkoutPage.getTotalPrice();
    console.log(`✓ Pricing - Items: ${itemTotal}, Tax: ${tax}, Total: ${total}`);

    // ====== ORDER COMPLETION ======
    await pages.checkoutPage.finishOrder();
    await pages.confirmationPage.verifyOrderCompleted();
    console.log('✓ Order completed successfully');

    const confirmationMessage = await pages.confirmationPage.getConfirmationMessage();
    expect(confirmationMessage).toBeTruthy();
    console.log(`✓ Confirmation message: ${confirmationMessage}`);

    // ====== LOGOUT ======
    await pages.confirmationPage.logout();
    console.log('✓ Logged out successfully');

    // Test completed successfully
    console.log('\n✓✓✓ FULL END-TO-END TEST COMPLETED SUCCESSFULLY ✓✓✓');
  });

  test('Should handle empty cart checkout', async () => {
    // Login
    await pages.loginPage.navigateToLoginPage();
    await pages.loginPage.loginAsStandardUser();

    // Go to cart without adding anything
    await pages.inventoryPage.goToCart();
    await pages.cartPage.verifyCartPageLoaded();

    // Verify cart is empty
    await pages.cartPage.verifyCartIsEmpty();
    console.log('✓ Cart is empty as expected');
  });

  test('Should sort products by different criteria', async () => {
    // Login
    await pages.loginPage.navigateToLoginPage();
    await pages.loginPage.loginAsStandardUser();

    // Get initial product list
    const initialProducts = await pages.inventoryPage.getAllProductNames();
    console.log(`Initial products: ${initialProducts.join(', ')}`);

    // Sort by price low to high
    await pages.inventoryPage.sortProducts('lohi');
    const sortedByPriceLowToHigh = await pages.inventoryPage.getAllProductNames();
    console.log(`Sorted (Low to High): ${sortedByPriceLowToHigh.join(', ')}`);

    // Verify sorting changed the order
    expect(initialProducts).not.toEqual(sortedByPriceLowToHigh);
    console.log('✓ Product sorting works correctly');
  });
});
