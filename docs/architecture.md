# Architecture

Credara Verifier API is a small layered Express service.

- `src/server` creates and starts the Express application.
- `src/api` owns route handlers and HTTP response shapes.
- `src/services` contains credential, issuer, hash, and verification logic.
- `src/storage` defines a storage interface and an in-memory implementation.
- `src/types` keeps shared API and domain types explicit.

The storage interface lets contributors add PostgreSQL without rewriting the route layer. The MVP defaults to mock mode and does not require blockchain connectivity.
