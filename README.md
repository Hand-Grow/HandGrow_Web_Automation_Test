# Playwright Automation Project

This repository contains an automation test suite using [Playwright](https://playwright.dev/) and TypeScript, following the Page Object Model (POM) design pattern.

## Project Structure

- `src/pages`: Page Object classes representing application pages.
- `src/tests`: Test specifications.
- `src/utils`: Utility functions.
- `src/fixtures`: Custom test fixtures.
- `src/data`: Test data.
- `playwright.config.ts`: Playwright configuration.

## Prerequisites

- Node.js (v14 or higher)
- npm

## Setup

1.  Clone the repository.
2.  Install dependencies:

```bash
npm install
```

3.  Install Playwright browsers:

```bash
npx playwright install
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test src/tests/login.spec.ts
```

Run tests in UI mode:

```bash
npx playwright test --ui
```

Run tests in headed mode (visible browser):

```bash
npx playwright test --headed
```

## Viewing Reports

Generate and view the HTML report:

```bash
npx playwright show-report
```
