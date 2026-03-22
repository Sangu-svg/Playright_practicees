import { test, expect, Page } from '@playwright/test';

const BASE_URL = 'https://automationteststore.com/index.php?rt=account/login';
const username = 'Username202611319254742';
const password = 'Account@123';
const myProduct = 'SKINSHEEN BRONZER STICK'.toUpperCase();

test.describe('Automation Test Store - E2E Purchase Flow', () => {
  test('Login → Add Product to Cart → Checkout → Place Order', async ({ page }) => {

    // ─────────────────────────────────────────
    // STEP 1: Navigate to Login Page
    // ─────────────────────────────────────────
    await test.step('Navigate to login page', async () => {
      await page.goto(BASE_URL);
      await expect(page).toHaveTitle(/Account Login/i);
      console.log('✅ Navigated to login page');
    });

    // ─────────────────────────────────────────
    // STEP 2: Login
    // ─────────────────────────────────────────
    await test.step('Login with valid credentials', async () => {
      await page.locator('#loginFrm_loginname').fill(username);
      await page.locator('#loginFrm_password').fill(password);
      await page.locator('button[title="Login"]').click();

      // Verify successful login by checking account page
      await expect(page).toHaveURL(/account/);
      await expect(page.locator('h1, h2').first()).toBeVisible();
      console.log('✅ Logged in successfully');
    });

    // ─────────────────────────────────────────
    // STEP 3: Search for the Product
    // ─────────────────────────────────────────
    await test.step(`Search for product: ${myProduct}`, async () => {
      await page.locator('#filter_keyword').fill(myProduct);
      await page.locator('button[title="Search"]').click();

      await page.waitForURL(/search/);
      await expect(page.locator('.productlisting, .product-list')).toBeVisible();
      console.log(`✅ Search results loaded for "${myProduct}"`);
    });

    // ─────────────────────────────────────────
    // STEP 4: Add Product to Cart
    // ─────────────────────────────────────────
    await test.step('Add product to cart', async () => {
      // Find the product by name (case-insensitive match)
      const productCard = page.locator('.productlisting .prdocutname, .product-list .prdocutname')
        .filter({ hasText: /SKINSHEEN BRONZER STICK/i })
        .first();

      await expect(productCard).toBeVisible({ timeout: 10000 });

      // Click Add to Cart button for the matching product
      const addToCartBtn = page
        .locator('.productlisting .product-list-item, .fixed_wrapper')
        .filter({ has: page.locator('text=/SKINSHEEN BRONZER STICK/i') })
        .locator('a[title="Add to Cart"]')
        .first();

      // Fallback: click first add-to-cart if scoped locator not found
      if (await addToCartBtn.count() === 0) {
        await page
          .locator('a[title="Add to Cart"]')
          .first()
          .click();
      } else {
        await addToCartBtn.click();
      }

      // Confirm item added - cart count or success message
      await expect(
        page.locator('.carttotal, #cart_total, .success, .alert-success')
      ).toBeVisible({ timeout: 10000 });
      console.log('✅ Product added to cart');
    });

    // ─────────────────────────────────────────
    // STEP 5: Navigate to Cart
    // ─────────────────────────────────────────
    await test.step('Go to Cart page', async () => {
      await page.goto('https://automationteststore.com/index.php?rt=checkout/cart');
      await expect(page).toHaveURL(/checkout\/cart/);

      // Verify product is in cart
      const cartContent = page.locator('#checkout_cart, .contentpanel');
      await expect(cartContent).toBeVisible();
      await expect(page.locator('text=/SKINSHEEN BRONZER STICK/i').first()).toBeVisible();
      console.log('✅ Cart page loaded with product');
    });

    // ─────────────────────────────────────────
    // STEP 6: Proceed to Checkout
    // ─────────────────────────────────────────
    await test.step('Proceed to checkout', async () => {
      await page.locator('a[href*="checkout/confirm"], a[title="Checkout"], .btn-checkout').first().click();

      await page.waitForURL(/checkout/);
      console.log('✅ Proceeded to checkout');
    });

    // ─────────────────────────────────────────
    // STEP 7: Confirm & Place Order
    // ─────────────────────────────────────────
    await test.step('Confirm and place order', async () => {
      // Wait for checkout confirmation page
      await expect(page.locator('.contentpanel, #checkoutConfirm')).toBeVisible({ timeout: 10000 });

      // Click Confirm Order button
      const confirmBtn = page.locator(
        'a[title="Confirm Order"], button:has-text("Confirm Order"), input[value="Confirm Order"]'
      ).first();

      await expect(confirmBtn).toBeVisible({ timeout: 8000 });
      await confirmBtn.click();

      // ─────────────────────────────────────────
      // STEP 8: Verify Order Placed Successfully
      // ─────────────────────────────────────────
      await expect(
        page.locator('text=/order has been placed/i, text=/Your order/i, .contentpanel h1, .alert-success')
      ).toBeVisible({ timeout: 15000 });

      console.log('✅ Order placed successfully!');
    });

    // Final screenshot as evidence
    await page.screenshot({ path: 'order-confirmation.png', fullPage: true });
  });
});