import { test, expect } from '../fixtures/baseTest';

test.describe('Login Functionality', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('should login successfully with valid credentials', async ({ loginPage }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    // Add assertion here to verify successful login, e.g., check URL or element presence
    await expect(loginPage.page).toHaveURL('https://www.saucedemo.com/inventory.html');
  });

  test('should show error with invalid credentials', async ({ loginPage }) => {
    await loginPage.login('locked_out_user', 'secret_sauce');
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Epic sadface: Sorry, this user has been locked out.');
  });
});
