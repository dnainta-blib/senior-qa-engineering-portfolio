# Deepika Nainta – Senior Quality Engineer

**Toronto, ON** · [LinkedIn](https://www.linkedin.com/in/deepikanainta/) · ISTQB Certified Tester (CTFL)

![Playwright Tests](https://github.com/dnainta-blib/senior-qa-engineering-portfolio/actions/workflows/playwright.yml/badge.svg)
![Postman API Tests](https://github.com/dnainta-blib/senior-qa-engineering-portfolio/actions/workflows/api-tests.yml/badge.svg)

QA professional with 10+ years in software quality assurance, focused on test automation, API testing and
quality strategy for web, mobile and SaaS platforms. This repository shows working examples of how I design,
build and run automated tests. Every project here runs in GitHub Actions.

## Portfolio projects

### 1. [Playwright + TypeScript Test Automation Framework](01-playwright-typescript/)

UI tests for an e-commerce demo app and REST API tests, built on a Page Object Model with fixtures and data-driven tests.

- **72 test runs**: 21 UI tests on Chromium, Firefox and WebKit, plus 9 API tests
- Login (positive and negative), inventory, cart, and the checkout flow end to end with form validation
- API tests with Playwright's `request` API: auth with bearer tokens, pagination, schema and type checks, 404 and 201 cases
- `getByRole` and `getByTestId` locators, web-first assertions, traces and screenshots on failure

### 2. [API Testing with Postman](02-api-testing-postman/)

A Postman collection for the DummyJSON REST API, run with Newman in CI.

- **14 test cases, 50 assertions**: auth, CRUD, and negative and security tests
- Request chaining with access and refresh tokens; response-time checks
- 📋 [View all test cases](02-api-testing-postman/TEST_CASES.md)

## Technical skills

| Category | Tools and techniques |
|---|---|
| UI automation | Playwright (TypeScript), Selenium WebDriver (Java), TestNG, Page Object Model |
| API testing | Postman, Newman, Playwright API testing, RestAssured, Swagger / OpenAPI, REST and SOAP |
| CI/CD | GitHub Actions, Jenkins, Bamboo, GitLab, Git |
| Data | SQL (Oracle, SQL Server), backend data validation |
| Non-functional | Performance (Apache JMeter), accessibility (WCAG / AODA, NVDA), security checks (OWASP) |
| Process | Agile / Scrum, test strategy and planning, risk-based testing, defect management (Jira, Confluence) |

## Run the projects

Each project folder has its own README with setup steps. Both test suites also run automatically on every push.
To see the results, open the **Actions** tab and choose a run.
