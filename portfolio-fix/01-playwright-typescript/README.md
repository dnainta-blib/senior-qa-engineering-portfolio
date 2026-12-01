# Playwright + TypeScript Test Automation Framework

![Playwright Tests](https://github.com/dnainta-blib/senior-qa-engineering-portfolio/actions/workflows/playwright.yml/badge.svg)

UI tests for [Sauce Demo](https://www.saucedemo.com) and REST API tests for [DummyJSON](https://dummyjson.com),
built with Playwright and TypeScript and run in GitHub Actions on every push.

**72 test runs**: 21 UI tests on Chromium, Firefox and WebKit, plus 9 API tests.

## Project structure

```text
01-playwright-typescript/
├── fixtures/
│   └── test-fixtures.ts       # page-object fixtures; logs in once per test
├── pages/                     # Page Object Model
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── test-data/
│   └── users.ts               # demo accounts and data for data-driven tests
├── tests/
│   ├── ui/
│   │   ├── login.spec.ts      # positive and negative login
│   │   ├── inventory.spec.ts  # product listing, prices, sorting
│   │   ├── cart.spec.ts       # add to cart
│   │   └── checkout.spec.ts   # end-to-end purchase and form validation
│   └── api/
│       ├── dummyjson-api.spec.ts   # REST API: auth, products, posts
│       └── app-shell-smoke.spec.ts # smoke check that Sauce Demo is up
└── playwright.config.ts
```

## Test coverage

| Area | Tests | Covers |
|---|---|---|
| Login | LOGIN_001–006 | Valid login; locked-out user, wrong password, empty username or password (data-driven); direct URL access without logging in |
| Inventory | INV_001–007 | Page load, product count, names, prices, images, descriptions, A–Z sorting |
| Cart | CART_001–003 | Empty cart; adding one or several products |
| Checkout | CHK_001–005 | End-to-end purchase; item total for several products; required-field validation (data-driven) |
| API | API_001–008 | Login with valid and invalid credentials, bearer-token protected route, pagination, field and type checks, 404, create (201) |
| Smoke | SMOKE_001 | App entry point returns the expected HTML shell |

## Framework design

- **Page Object Model**: page classes hold locators and actions; assertions stay in the tests.
- **Fixtures**: `inventoryPage`, `cartPage` and `checkoutPage` start already logged in, so tests don't repeat login steps.
- **Resilient locators**: `getByRole`, `getByPlaceholder` and `getByTestId`, with `testIdAttribute` set to Sauce Demo's `data-test` attribute. No XPath.
- **Data-driven tests**: negative login and checkout-validation cases come from `test-data/users.ts`.
- **Separate projects**: UI tests run on 3 browsers; API tests run once, with their own `baseURL`.
- **Stable waits**: web-first assertions and `expect.poll()`; no fixed sleeps.
- **CI-ready**: retries and a single worker on CI, `forbidOnly`, traces on first retry, screenshots on failure, and HTML and JUnit reports.

## Run locally

```bash
npm ci
npx playwright install
npm test               # everything
npm run test:ui        # UI tests on all 3 browsers
npm run test:api       # API tests only
npm run report         # open the HTML report
```

## CI

[`.github/workflows/playwright.yml`](../.github/workflows/playwright.yml) runs the suite on every push and pull request
that changes this folder. Per-test results show under **Playwright Test Results** in each run, and the HTML report is
under **Artifacts → playwright-report**.
