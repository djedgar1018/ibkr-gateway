# IBKR Client Portal Gateway

Runs the Interactive Brokers Client Portal API Gateway for IntelliTradeAI.

## Setup

1. Set `IBKR_ACCOUNT_ID` environment variable in Railway
2. The gateway authenticates via IBKR's SSO — you must authenticate manually
   after each restart via: https://your-railway-url/v1/api/iserver/auth/status

## Authentication Flow

1. POST /v1/api/iserver/auth/ssodh2  (initiate)
2. Complete auth in browser
3. GET /v1/api/iserver/auth/status   (verify)

## Endpoints (forwarded to IBKR)

- GET  /v1/api/iserver/auth/status
- GET  /v1/api/portfolio/accounts
- GET  /v1/api/portfolio/{accountId}/positions/0
- POST /v1/api/iserver/order

See: https://www.interactivebrokers.com/api/doc.html
