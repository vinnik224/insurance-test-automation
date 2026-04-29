import { test, expect } from '@playwright/test';

test.describe('Insurance Domain - Example Tests', () => {
  test('should load the homepage', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/.*/);
  });

  test('should display insurance products', async ({ page }) => {
    await page.goto('/');
    // Example: Check for product elements
    const products = page.locator('.product-card');
    await expect(products.first()).toBeVisible();
  });
});