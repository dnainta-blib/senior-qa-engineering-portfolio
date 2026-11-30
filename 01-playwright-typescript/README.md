# Playwright TypeScript

```text
tests/
  ui/
  api/
  integration/
pages/
  LoginPage.ts
  InventoryPage.ts
  CartPage.ts
fixtures/
test-data/
utils/
playwright.config.ts
README.md
```

Run the API and UI checks with `npm test`. The API check uses Playwright's
`APIRequestContext` to validate the Sauce Demo app-shell HTTP response.
