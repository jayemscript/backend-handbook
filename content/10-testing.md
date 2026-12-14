# Testing

Choose tests that help verify application behavior and service boundaries.

## Unit Test
- Description: Tests one function or class alone.
- Usage: Business logic. Jest, Vitest.

## Integration Test
- Description: Tests parts working together.
- Usage: API with a real database. Supertest, Testcontainers.

## End-to-End Test
- Description: Tests a full user flow.
- Usage: Login to checkout. Playwright.

## Contract Test
- Description: Checks two services agree on their API.
- Usage: Pact.

## Mock
- Description: Fake replacement for a dependency.
- Usage: Do not call the real payment provider in tests.

## Load Test
- Description: Measures behavior under heavy traffic.
- Usage: k6, Artillery.
