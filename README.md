# Credara Verifier API

Credara Verifier API is a mock-mode backend for generating deterministic exam result hashes, managing mock credential records, verifying certificate proofs, managing issuer records, and exposing credential analytics for the Credara Labs ecosystem.

It exists to give Credara Portal and Credara Contracts contributors a safe off-chain API surface while product and contract boundaries are still evolving. The MVP does not require real blockchain connectivity and does not store real student private data.

## Privacy Model

The API stores only mock records and safe credential metadata. It must not store private keys, raw student answers, government identifiers, addresses, or sensitive student profile data. Hash generation uses only `certificateId`, `issuerId`, `examTitle`, `resultStatus`, and `issuedAt`.

## Quick Start

```bash
npm install
npm run dev
```

The server defaults to `http://localhost:4200`.

## Commands

```bash
npm run dev
npm run build
npm start
npm run lint
npm run typecheck
npm test
npm run test:watch
```

## Maintainer Docs

- [Release checklist](docs/release-checklist.md)

## API Endpoints

- `GET /health`
- `GET /certificates`
- `GET /certificates/:id`
- `POST /certificates/hash`
- `POST /verify`
- `GET /issuers`
- `GET /analytics/summary`

## Mock Data

Mock certificates and issuers live in `src/utils/sampleData.ts`. The sample data uses display names only and placeholder wallet addresses. This keeps the project useful for local development without introducing real student data or private keys.

## Hash Generation

Proof hashes are deterministic SHA-256 hashes generated from safe credential fields. The hash service intentionally excludes private student answers and any secret material. The generated hash can later be compared with a contract-stored proof hash when a real adapter is added.

## Ecosystem Relationship

- Credara Portal: user interface for learners, issuers, and verifiers.
- Credara Contracts: future on-chain proof registry and verification layer.
- Credara Verifier API: off-chain mock records, hash generation, verification logic, issuer listings, and analytics.

This project does not claim official affiliation with any blockchain ecosystem.

## Roadmap

- PostgreSQL storage adapter.
- Smart contract proof verification adapter.
- Issuer authentication and authorization.
- Pagination, CSV exports, and rate limiting.
- Deployment pipeline and Credara Portal integration.

## Contributing

See `CONTRIBUTING.md` for setup, workflow, and issue guidance. Keep changes privacy-preserving and mock-mode honest.

## License

MIT. See `LICENSE`.
