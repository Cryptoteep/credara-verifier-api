# Release Checklist

Use this checklist before publishing or deploying a Credara Verifier API release. The API is mock-mode and privacy-preserving, so every release should preserve that boundary.

## 1. Confirm Scope

- Review the issues and pull requests included in the release.
- Confirm whether the release changes route behavior, response shapes, storage behavior, or only documentation.
- Note any compatibility impact for Credara Portal or Credara Contracts.

## 2. Run Local Quality Gates

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

If a check is skipped, record why in the release notes.

## 3. Review Privacy and Mock-Mode Boundaries

- Confirm no real student records, government identifiers, private keys, or secrets were added.
- Confirm hash generation still uses only safe credential fields.
- Confirm sample data remains placeholder-only.
- Review new logs and errors for accidental disclosure of private input.

## 4. Update Documentation

- Update `README.md` if commands, endpoints, or ecosystem assumptions changed.
- Update API docs when route request or response shapes changed.
- Update deployment notes when required environment variables, ports, or start commands changed.
- Add migration notes for any storage or mock-data shape changes.

## 5. Versioning and Changelog Notes

- Choose the release type: patch for fixes/docs, minor for new compatible features, major for breaking API behavior.
- Summarize user-facing changes.
- List breaking changes and migration steps first.
- Include known limitations that remain in mock mode.

## 6. Deployment Notes

- Confirm the production start command still points at the built server.
- Confirm required environment variables are documented.
- Confirm the health endpoint responds after deployment.
- Record the deployment target, commit SHA, and release tag.

## 7. Final Maintainer Review

- Re-read the release notes as an API consumer.
- Confirm linked issues and PRs are correct.
- Confirm the release does not imply real blockchain connectivity or real student-data storage before those integrations exist.
