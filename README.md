Portfolio Repo Review: Senior QE 
Dec 1, 2026 · @Deepika Nainta
Repo: https://github.com/dnainta-blib/senior-qa-engineering-portfolio
Reviewed as a senior technical lead, against the StackAdapt Senior Quality Engineer role.
Verdict: don't send this link yet. The Playwright code shows real skill. But a reviewer starts at the main README and then checks whether your claims hold up, and two things fail that check right away.
Fix before sharing (an afternoon of work)
1.	The main README says every project is "Coming soon." It also says 11+ years and lists SQL testing, but there's no SQL work in the repo. A reviewer may close the tab before scrolling down to the real code.
2.	The Postman README claims something that isn't there. It shows a pass/fail badge and says Newman runs in GitHub Actions, but the workflow file it points to (api-tests.yml) doesn't exist. To a hiring manager, a claim that doesn't hold up is worse than a missing feature.
3.	The "API" project in Playwright runs nothing. It looks for dummyjson-api.spec.ts, which doesn't exist. Your two API tests are identical, and both only check that the home page returns HTML. That's a smoke check, not API testing. It undersells your real OAuth and bearer-token experience.
4.	Half the tests ignore your own framework. cart.spec and inventory.spec hard-code the URL and password instead of using your fixtures, and LoginPage.goto() ignores baseURL and your .env file. A reviewer will ask whether you actually designed the framework or added it later.
New README for the repo (fixes item 1)
Paste this over the current root README.md. It only claims what is in the repo today; planned work sits in the roadmap, so tick items off as they land. Also delete the badge line at the top of 02-api-testing-postman/README.md until api-tests.yml exists.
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
Code issues a senior reviewer will notice
•	INV_007 can't fail. Sauce Demo already lists products A to Z, so the test passes even if sorting is broken. Test Z to A or price low to high instead. Explaining a catch like this in an interview is a strong signal.
•	The checkout tests log in twice. The inventoryPage fixture logs in, then the test calls loginPage.login() again.
•	It mixes two styles for the same thing: getByTestId and raw [data-test=...] selectors. There's also leftover commented-out code with broken indentation.
•	Every test logs in through the UI. Using a setup project with storageState (save the login once, reuse it everywhere) is the standard senior approach.
What's missing for a Senior QE
•	Accessibility tests with axe-core. Accessibility is your strongest differentiator, and it isn't in the repo at all.
•	Real API tests in Playwright: an authentication flow, schema checks, and negative cases.
•	No tsconfig.json, linting or type checking in CI, and no @smoke/@regression tags with matching npm scripts.
•	A short test strategy document: scope, risks, what's automated vs. manual, and why. This is what shows lead-level thinking.
Commit history
Messages like "test", "move acrion file" and "Add files via upload" look careless, and reviewers do read history. From now on, use clear messages like feat: add checkout tests, and work in branches with pull requests.
What already works
•	Page objects with private locators, with assertions kept in the tests
•	Data-driven negative tests with test IDs
•	Auto-retrying assertions with expect.poll
•	Traces captured on retry
•	A solid Postman suite: 14 cases, 50 assertions, chained auth tokens
