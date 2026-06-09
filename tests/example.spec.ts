import { test, expect } from '@playwright/test';
import user from '../Data/users.json';

test('Complete E-Commerce Flow', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.fill('[data-test="username"]', user.username);
  await page.fill('[data-test="password"]', user.password);
  await page.click('[data-test="login-button"]');

  await expect(page).toHaveURL(
    new RegExp(user.expectedUrl)
  );

  await page.selectOption(
    '[data-test="product-sort-container"]',
    'lohi'
  );

  await page.locator('.inventory_item button').nth(0).click();
  await page.locator('.inventory_item button').nth(1).click();

  await expect(
    page.locator('.shopping_cart_badge')
  ).toHaveText('2');

  await page.click('.shopping_cart_link');

  await expect(
    page.locator('.cart_item')
  ).toHaveCount(2);

  await page.click('[data-test="checkout"]');

  await page.fill(
    '[data-test="firstName"]',
    user.checkoutUser.firstName
  );

  await page.fill(
    '[data-test="lastName"]',
    user.checkoutUser.lastName
  );

  await page.fill(
    '[data-test="postalCode"]',
    user.checkoutUser.postalCode
  );

  await page.click('[data-test="continue"]');

  await expect(
    page.locator('.summary_info')
  ).toBeVisible();

  await page.click('[data-test="finish"]');

  await expect(
    page.locator('.complete-header')
  ).toHaveText(user.messages.orderSuccess);
});

test('Add product to cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', user.username);
  await page.fill('#password', user.password);

  await page.click('#login-button');

  await page.click('#add-to-cart-sauce-labs-backpack');

  await expect(
    page.locator('.shopping_cart_badge')
  ).toHaveText('1');
});

test('Checkout validation', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', user.username);
  await page.fill('#password', user.password);

  await page.click('#login-button');

  await page.click('#add-to-cart-sauce-labs-backpack');

  await page.click('.shopping_cart_link');
  await page.click('#checkout');

  await page.click('#continue');

  await expect(
    page.locator('[data-test="error"]')
  ).toContainText(user.messages.checkoutValidation);
});

test('Invalid login', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', user.username);
  await page.fill('#password', user.invalidPassword);

  await page.click('#login-button');

  await expect(
    page.locator('[data-test="error"]')
  ).toContainText(user.messages.invalidLogin);
});

test('Login with empty fields', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.click('#login-button');

  await expect(
    page.locator('[data-test="error"]')
  ).toContainText(user.messages.emptyUsername);
});

test('User can logout', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', user.username);
  await page.fill('#password', user.password);

  await page.click('#login-button');

  await page.click('#react-burger-menu-btn');
  await page.click('#logout_sidebar_link');

  await expect(page).toHaveURL('https://www.saucedemo.com/');
});

test('Complete purchase', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', user.username);
  await page.fill('#password', user.password);

  await page.click('#login-button');

  await page.click('#add-to-cart-sauce-labs-backpack');

  await page.click('.shopping_cart_link');
  await page.click('#checkout');

  await page.fill(
    '#first-name',
    user.checkoutUser.firstName
  );

  await page.fill(
    '#last-name',
    user.checkoutUser.lastName
  );

  await page.fill(
    '#postal-code',
    user.checkoutUser.postalCode
  );

  await page.click('#continue');
  await page.click('#finish');

  await expect(
    page.locator('.complete-header')
  ).toHaveText(user.messages.orderSuccess);
});
