import { test, expect } from '@playwright/test';

/**
 * E2E Tests for Home Page
 *
 * Basic smoke tests for the application home page
 */

test.describe('Home Page', () => {
  test('should load home page', async ({ page }) => {
    await page.goto('/');

    // Wait for page to load
    await page.waitForLoadState('networkidle');
    // Wait for any page animations to complete (framer-motion transitions)
    await page.waitForTimeout(400);

    // Verify app title is present
    await expect(page.locator('h1')).toBeVisible();
  });

  test('should display navigation sidebar', async ({ page }) => {
    await page.goto('/');

    // Wait for page to load
    await page.waitForLoadState('networkidle');
    // Wait for any page animations to complete (framer-motion transitions)
    await page.waitForTimeout(400);

    // Check for navigation items
    await expect(page.locator('nav')).toBeVisible();
    await expect(page.locator('a[href="/"]').first()).toBeVisible();
  });

  test('should navigate between pages', async ({ page }) => {
    await page.goto('/');

    // Wait for page to load
    await page.waitForLoadState('networkidle');
    // Wait for any page animations to complete (framer-motion transitions)
    await page.waitForTimeout(400);

    // Click home link
    await page.click('a[href="/"]');
    await expect(page).toHaveURL('/');
  });

  test('should verify backend API is reachable', async ({ page }) => {
    await page.goto('/');

    // Wait for page to load
    await page.waitForLoadState('networkidle');
    // Wait for any page animations to complete (framer-motion transitions)
    await page.waitForTimeout(400);

    // Make a test API request via the browser context
    const response = await page.evaluate(async () => {
      try {
        const apiUrl = window.location.origin.replace(':3000', ':4000') + '/health';
        const res = await fetch(apiUrl);
        return { ok: res.ok, status: res.status };
      } catch (error) {
        return { ok: false, status: 0, error: String(error) };
      }
    });

    // Verify backend is responding
    expect(response.ok).toBe(true);
    expect(response.status).toBe(200);
  });
});
