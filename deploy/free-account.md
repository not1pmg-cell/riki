# RIKI free server accounts
Independent account-only Mini App service. Uses signed Telegram initData and a separate SQLite database. No legacy wallet, game, payment, referral, transfer or withdrawal API is exposed. Free welcome bonus is independent of payment and can only be claimed once per Telegram ID. No browser balance or Guest fallback.

Deployment requires a dedicated HTTPS origin and a reverse proxy to the loopback service (default port 8766), a dedicated data directory outside the repository, and a bot token stored only in the server's secret environment. Required environment names: RIKI_FREE_BOT_TOKEN, RIKI_FREE_ORIGIN (HTTPS origin, no trailing slash), RIKI_FREE_DATA_DIR; optional RIKI_FREE_PORT. Start the service with Python 3.10+ using tools/free_account_server.py. Restrict the reverse proxy to this service; never proxy the old wallet/game API on the free origin. Use TLS and suitable request/rate limits on the reverse proxy. No secret values belong in Git. Telegram's Mini App must be configured for this dedicated origin by the operator only after tests and deployment verification.

The existing isolated Pages application is unchanged. This is not a migration of old balances or a server-side implementation of the legacy games. Do not import paid balances. Existing account records and the legacy database are untouched.

Test with `python -m unittest discover -s tools -p test_free_account_server.py`. Tests use fake Telegram credentials and temporary databases only.
