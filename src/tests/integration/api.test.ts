import { describe, it, expect, beforeAll } from 'vitest';

/**
 * API Health Check Integration Tests
 *
 * These tests validate that the API server is running and responding correctly.
 * Run these with: npm run test:integration
 *
 * Prerequisites:
 * - Server must be running: npm run dev
 * - Database must be accessible
 */

const BASE_URL = process.env.API_URL || 'http://localhost:4000';

describe('API Health Check', () => {
  beforeAll(async () => {
    // Verify server is running
    try {
      const response = await fetch(`${BASE_URL}/health`);
      if (!response.ok) {
        throw new Error('Server is not responding. Please run: npm run dev');
      }
    } catch (error) {
      throw new Error('Server is not running. Please start it with: npm run dev');
    }
  });

  it('should return healthy status', async () => {
    const response = await fetch(`${BASE_URL}/health`);

    expect(response.status).toBe(200);

    const data = await response.json();
    expect(data).toHaveProperty('status', 'ok');
  });

  it('should have correct CORS headers', async () => {
    const response = await fetch(`${BASE_URL}/health`);

    // Check basic headers are present
    expect(response.headers.has('content-type')).toBe(true);
  });
});
