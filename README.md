# Simple Jest Coverage

A TypeScript project with Jest for testing and code coverage.

## Project Structuresrc/
├── bank/
│   └── bank.ts
test/
├── bank/
│   └── bank.test.ts
├── orders/
│   └── orders.test.ts## Test Checklist

### PUT `/test-orders/{id}` — Update an order by ID

| # | Scenario | Status |
|---|----------|--------|
| 1 | Successfully update an order with a valid ID and valid 16-digit API key (200) | ✅ |
| 2 | Attempt to update an order without API key (400) | ✅ |
| 3 | Attempt to update an order with an invalid API key (401) | ✅ |
| 4 | Attempt to update an order with empty request body (400) | ✅ |

### DELETE `/test-orders/{id}` — Delete an order by ID

| # | Scenario | Status |
|---|----------|--------|
| 5 | Successfully delete an order with a valid ID and valid 16-digit API key (204) | ✅ |
| 6 | Attempt to delete an order without API key (400) | ✅ |
| 7 | Attempt to delete an order with an invalid API key (401) | ✅ |

### GET `/test-orders/auth` — Get API key with username and password

| # | Scenario | Status |
|---|----------|--------|
| 8 | Successfully retrieve an API key with valid username and password (200) | ✅ |
| 9 | Attempt to retrieve API key without username (500) | ✅ |
| 10 | Attempt to retrieve API key without password (500) | ✅ |
| 11 | Attempt to retrieve API key without username and password (500) | ✅ |
