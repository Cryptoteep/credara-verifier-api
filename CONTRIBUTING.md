# Contributing

Thanks for helping improve Credara Verifier API.

## Local Setup

```bash
npm install
npm run dev
```

## Before Opening a PR

Run:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Contribution Notes

- Keep mock mode clear in docs and API behavior.
- Do not add real student data, private keys, or secrets.
- Prefer small issues with clear acceptance criteria.
- Add tests for route, service, and storage changes.
- Use the existing storage interface when adding persistence.
