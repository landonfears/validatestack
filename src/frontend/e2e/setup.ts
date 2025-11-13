import { chromium, FullConfig } from '@playwright/test';

/**
 * Global setup for E2E tests
 *
 * This runs once before all tests.
 * Use this for:
 * - Database seeding
 * - Authentication setup
 * - Global state initialization
 */
async function globalSetup(config: FullConfig) {
  console.log('🚀 Starting E2E test suite for validatestack');

  // Optional: Verify backend is running
  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    // Check if backend is responding (10 second timeout - fail fast)
    const response = await page.goto('http://localhost:4000/health', {
      waitUntil: 'networkidle',
      timeout: 10000,
    });

    if (!response?.ok()) {
      const errorMsg = '❌ Backend health check failed - backend is not responding';
      console.error(errorMsg);
      console.error('   Start backend with: cd .. && npm run dev');
      throw new Error(errorMsg);
    } else {
      console.log('✓ Backend is ready');
    }
  } catch (error) {
    const errorMsg = '❌ Backend is not running on port 4000';
    console.error(errorMsg);
    console.error('   Start backend with: cd .. && npm run dev');
    console.error('   Then run tests with: npm run test:e2e');
    throw new Error(errorMsg);
  } finally {
    await browser.close();
  }
}

export default globalSetup;
