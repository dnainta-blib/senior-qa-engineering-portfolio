# API Testing with Postman

![API Tests](https://github.com/dnainta-blib/senior-qa-engineering-portfolio/actions/workflows/api-tests.yml/badge.svg)

A Postman test suite for the public [DummyJSON](https://dummyjson.com) REST API, run automatically in
**GitHub Actions** with **Newman** on every push and pull request.

📋 **[View all test cases](TEST_CASES.md)**: 14 test cases, 50 assertions

## Coverage

| Folder | What it tests |
|---|---|
| Auth | Login with valid credentials, protected `/auth/me` route with a bearer token, token refresh |
| Posts (CRUD) | List, get by id, create, update and delete posts |
| Negative Tests | Wrong password, missing username, empty body, missing and invalid tokens, non-existent id |

## Techniques

- **Request chaining**: the login response saves `accessToken` and `refreshToken` as collection variables for later requests
- **Bearer token authentication** and token refresh
- **Positive and negative testing**: status codes, error messages, no data exposed without a valid token
- **Response validation**: status codes, required fields, field values
- **Performance check**: every request must respond in under 2000 ms

## Project structure

```text
02-api-testing-postman/
├── collections/
│   └── dummyjson-api-tests.postman_collection.json
├── TEST_CASES.md
└── README.md
```

The CI workflow is at the repo root: [`.github/workflows/api-tests.yml`](../.github/workflows/api-tests.yml).

## Run it

**In Postman:** Import the collection, then right-click it and choose **Run collection**.

**From the command line:**

```bash
npm install -g newman newman-reporter-htmlextra
newman run collections/dummyjson-api-tests.postman_collection.json \
  -r cli,htmlextra --reporter-htmlextra-export reports/report.html
```

**In CI:** Every push to `main` runs the suite. Open the **Actions** tab, choose a run, and look under
**Postman API Test Results** to see each test passed or failed. The full HTML report is under
**Artifacts → newman-report**.
