import { Page } from '@playwright/test';

/**
 * Authentication Helpers
 *
 * Helper functions for authenticating users in E2E tests.
 * These handle login flows so tests can focus on feature testing.
 */

/**
 * Login as test user
 *
 * Navigates to login page and authenticates with test credentials.
 * If the test user doesn't exist, registers them first.
 * Waits for redirect to home page after successful login.
 *
 * @param page - Playwright page object
 */
export async function loginAsTestUser(page: Page): Promise<void> {
  // First try to register the test user (in case they don't exist)
  try {
    await page.goto('/register');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(400);

    await page.fill('[data-testid="email-input"]', 'test@example.com');
    await page.fill('[data-testid="password-input"]', 'password123');
    await page.fill('[data-testid="name-input"]', 'Test User');
    await page.click('[data-testid="signup-button"]');

    // Wait a bit to see if registration succeeds (redirects to home)
    await page.waitForTimeout(1500);

    // If we're already on home page, registration succeeded, we're done
    const currentUrl = page.url();
    if (currentUrl.includes('://')) {
      try {
        if (new URL(currentUrl).pathname === '/') {
          await page.waitForLoadState('networkidle');
          return;
        }
      } catch {
        // Invalid URL, continue to login
      }
    }
  } catch {
    // Registration failed, continue to login
  }

  // If registration didn't redirect us to home, try logging in
  // Navigate to login page
  await page.goto('/login');

  // Wait for page to load
  await page.waitForLoadState('networkidle');
  // Wait for any page animations to complete (framer-motion transitions)
  await page.waitForTimeout(400);

  // Fill in credentials
  await page.fill('[data-testid="email-input"]', 'test@example.com');
  await page.fill('[data-testid="password-input"]', 'password123');

  // Click sign in button
  await page.click('[data-testid="signin-button"]');

  // Wait for redirect to home page
  await page.waitForURL('/');
  await page.waitForLoadState('networkidle');
  // Wait for any page animations to complete (framer-motion transitions)
  await page.waitForTimeout(400);
}

/**
 * Check if user is authenticated
 *
 * @param page - Playwright page object
 * @returns true if user is authenticated
 */
export async function isAuthenticated(page: Page): Promise<boolean> {
  try {
    // Check for auth indicator (e.g., user menu, logout button)
    const logoutButton = page.locator('[data-testid="logout-button"]');
    return await logoutButton.isVisible({ timeout: 1000 });
  } catch {
    return false;
  }
}

/**
 * Logout current user
 *
 * @param page - Playwright page object
 */
export async function logout(page: Page): Promise<void> {
  await page.click('[data-testid="logout-button"]');
  await page.waitForURL('/login');
  await page.waitForLoadState('networkidle');
}
