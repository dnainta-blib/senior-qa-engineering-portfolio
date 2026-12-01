import { expect, test } from '@playwright/test';

test.describe('Sauce Demo API', () => {
  test('API_001 - app entry point returns the expected HTML shell', async ({ request }) => {
    const response = await request.get(process.env.SAUCE_DEMO_URL ?? 'https://www.saucedemo.com/');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('text/html');

    const responseBody = await response.text();
    expect(responseBody).toContain('<title>Swag Labs</title>');
    expect(responseBody).toContain('<div id="root"></div>');
  });
});
