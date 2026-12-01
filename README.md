# Senior QA Engineering Portfolio

[![Playwright Tests](https://github.com/dnainta-blib/senior-qa-engineering-portfolio/actions/workflows/playwright.yml/badge.svg)](https://github.com/dnainta-blib/senior-qa-engineering-portfolio/actions/workflows/playwright.yml)

Hands-on test automation by **Deepika Nainta**, Senior QA Analyst and Quality Engineer (ISTQB CTFL) with 12 years in software QA. The projects run against public demo apps (Sauce Demo and DummyJSON) so anyone can clone and run them.

## What's inside

| Project | Stack | What it shows |
|---|---|---|
| [01 Playwright TypeScript](01-playwright-typescript) | Playwright, TypeScript, GitHub Actions | Page Object Model, custom fixtures, data-driven negative tests, cross-browser runs (Chromium, Firefox, WebKit), CI with HTML reports |
| [02 API testing with Postman](02-api-testing-postman) | Postman, Newman | 14 test cases and 50 assertions: bearer-token auth, token refresh, request chaining, CRUD, negative cases, response-time checks |

## UI test coverage

21 UI tests, each run in three browsers.

| Area | Scenarios |
|---|---|
| Login | Valid login, locked-out user, wrong password, empty username, empty password, direct URL without a session |
| Inventory | Product count, names, prices, images, descriptions, sorting |
| Cart | Empty cart, single product, multiple products |
| Checkout | End-to-end purchase, item total for several products, required-field validation |

## Framework design

- **Page objects** keep locators private and leave every assertion in the tests
- **Fixtures** hand tests a page that is already logged in
- **Test data** lives in `test-data/`, separate from test logic
- **Stable locators**: `data-test` attributes and accessible roles, no brittle CSS paths
- **Configuration** through `.env` (see `.env.example`)
- **CI-aware settings**: retries and traces only on CI, `test.only` blocked on CI

## Run it locally

```bash
cd 01-playwright-typescript
npm ci
npx playwright install
cp .env.example .env
npx playwright test
npx playwright show-report
```

## Continuous integration

GitHub Actions runs the Playwright suite on every push and pull request to `main`. The HTML report is uploaded as a build artifact for 30 days.

## Roadmap

- [ ] Accessibility tests with axe-core (WCAG 2.1 AA)
- [ ] API tests in Playwright: auth flow, schema validation, negative cases
- [ ] Run the Postman collection with Newman in CI
- [ ] Log in once with `storageState` instead of through the UI in every test
- [ ] Type checking and linting in CI, plus `@smoke` and `@regression` tags
- [ ] Test strategy document: scope, risks, automated vs. manual
- [ ] SQL and database testing

## About me

Senior QA Analyst and Quality Engineer in Toronto. I work across test strategy, UI and API automation, accessibility (WCAG and AODA with NVDA), performance testing with JMeter, and mobile testing.

[LinkedIn](https://www.linkedin.com/in/deepikanainta/)

