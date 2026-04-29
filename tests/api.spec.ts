import { test, expect } from '@playwright/test';

test.describe('Insurance API Tests', () => {
  const baseURL = process.env.BASE_URL || 'https://example.com';

  test('should get insurance policies', async ({ request }) => {
    const response = await request.get(`${baseURL}/api/policies`);
    expect(response.ok()).toBeTruthy();
  });

  test('should create a new quote', async ({ request }) => {
    const response = await request.post(`${baseURL}/api/quotes`, {
      data: {
        policyType: 'auto',
        coverage: 'full',
      },
    });
    expect(response.ok()).toBeTruthy();
  });
});