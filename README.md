# Truffle Research

Truffle Research is a growing suite of tools for analyzing financial assets. This monorepo holds the web apps, APIs, and shared libraries behind it.

<br/>

---

<br/>

## Forager API

All endpoints are `GET` requests. Locally, the API runs at
`http://127.0.0.1:3001`.

| Endpoint | Description | Query parameters | Example |
| --- | --- | --- | --- |
| `/api/health` | Checks that the server is running. Returns plain text `ok`. | None | `/api/health` |
| `/api/search` | Finds assets by ticker or company name, best match first. | `query` (required, up to 64 bytes), `limit` (1–10, default 10) | `/api/search?query=apple&limit=5` |
| `/api/market/quote/:symbol` | Latest price, daily change, volume, and market cap. | None | `/api/market/quote/AAPL` |
| `/api/market/history/:symbol` | Daily price candles and the 20-day average volume. Covers about five years by default. | `from`, `to` (optional, `YYYY-MM-DD`) | `/api/market/history/AAPL?from=2026-01-01` |
| `/api/fundamentals/:symbol/ratios` | Trailing-twelve-month financial ratios. | None | `/api/fundamentals/AAPL/ratios` |
| `/api/fundamentals/:symbol/income-statement` | Last five quarterly income statements, newest first. | None | `/api/fundamentals/AAPL/income-statement` |
| `/api/fundamentals/:symbol/income-statement/annual` | Last five annual income statements, newest first. | None | `/api/fundamentals/AAPL/income-statement/annual` |
