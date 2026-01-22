# QA Automation Assignment

## Tech Stack
- Playwright
- TypeScript

## Project Structure
- UI tests: `tests/web`
- API tests: `tests/api`

## How to Run

Install dependencies:
`npm install`

Install Playwright browsers:
`npx playwright install`

Run all tests:
`npx playwright test`

Run UI tests only:
`npx playwright test --project=ui-test`

Run API tests only:
`npx playwright test --project=api-test`