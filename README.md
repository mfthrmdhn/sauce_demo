# Sauce Demo E2E Tests

End-to-end test suite for [saucedemo.com](https://www.saucedemo.com) using Playwright and TypeScript, following the Page Object Model pattern.

## Test Coverage

- Full E2E checkout flow: login → browse products → add to cart → checkout → order confirmation

## Prerequisites

- Node.js
- Google Chrome installed

## Setup

```bash
npm install
npx playwright install chromium
```

Copy the environment file and set the base URL:

```bash
cp .env.example .env
```

`.env.example`:
```
BASE_URL=https://www.saucedemo.com/
```

## Running Tests

```bash
npm test
```

This runs all tests against the `SauceLabs` project (Chromium/Chrome). An HTML report is generated at `playwright-report/index.html` after each run.

## Project Structure

```
├── pages/               # Page Object Model classes
│   ├── login.page.ts
│   ├── home.page.ts
│   ├── product.page.ts
│   ├── cart.page.ts
│   ├── checkout-info.page.ts
│   ├── checkout-overview.page.ts
│   └── checkout-finish.page.ts
├── tests/
│   └── e2e.test.ts      # E2E test scenarios
├── playwright.config.ts
└── .env                 # Environment variables (not committed)
```
