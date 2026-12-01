import { expect, test } from '@playwright/test';

/**
 * REST API tests with Playwright's APIRequestContext, against the public DummyJSON API.
 * baseURL (https://dummyjson.com) is set on the "api" project in playwright.config.ts.
 * Credentials are DummyJSON's published demo user, not real ones.
 */
const demoUser = { username: 'emilys', password: 'emilyspass' };

test.describe('DummyJSON API - authentication', () => {
  test('API_001 - login with valid credentials returns tokens', async ({ request }) => {
    const response = await request.post('/auth/login', { data: demoUser });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.accessToken).toEqual(expect.any(String));
    expect(body.refreshToken).toEqual(expect.any(String));
    expect(body.username).toBe(demoUser.username);
  });

  test('API_002 - protected route returns the user when called with a bearer token', async ({ request }) => {
    const login = await request.post('/auth/login', { data: demoUser });
    const { accessToken } = await login.json();

    const response = await request.get('/auth/me', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.username).toBe(demoUser.username);
    expect(body).not.toHaveProperty('password');
  });

  test('API_003 - login with a wrong password is rejected', async ({ request }) => {
    const response = await request.post('/auth/login', {
      data: { username: demoUser.username, password: 'wrong-password' },
    });

    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body).toHaveProperty('message');
    expect(body).not.toHaveProperty('accessToken');
  });

  test('API_004 - login without a username is rejected', async ({ request }) => {
    const response = await request.post('/auth/login', { data: { password: demoUser.password } });

    expect(response.status()).toBe(400);
    expect(await response.json()).toHaveProperty('message');
  });
});

test.describe('DummyJSON API - products', () => {
  test('API_005 - product list honours the limit parameter', async ({ request }) => {
    const response = await request.get('/products', { params: { limit: 5 } });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.products).toHaveLength(5);
    expect(body.limit).toBe(5);
    expect(body.total).toBeGreaterThanOrEqual(5);
  });

  test('API_006 - single product has the expected fields and types', async ({ request }) => {
    const response = await request.get('/products/1');

    expect(response.status()).toBe(200);
    const product = await response.json();
    expect(product).toMatchObject({
      id: 1,
      title: expect.any(String),
      price: expect.any(Number),
      category: expect.any(String),
    });
    expect(product.price).toBeGreaterThan(0);
  });

  test('API_007 - unknown product id returns 404', async ({ request }) => {
    const response = await request.get('/products/999999');

    expect(response.status()).toBe(404);
    expect(await response.json()).toHaveProperty('message');
  });
});

test.describe('DummyJSON API - posts', () => {
  test('API_008 - new post is created and echoed back', async ({ request }) => {
    const newPost = { title: 'Playwright API test post', userId: 5 };

    const response = await request.post('/posts/add', { data: newPost });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.id).toEqual(expect.any(Number));
    expect(body.title).toBe(newPost.title);
  });
});
