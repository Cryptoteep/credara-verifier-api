# Hash Generation

Credara Verifier API generates deterministic SHA-256 proof hashes from safe fields only:

- `certificateId`
- `issuerId`
- `examTitle`
- `resultStatus`
- `issuedAt`

The hash service normalizes string fields before hashing so equivalent casing and surrounding whitespace produce stable hashes. It never includes raw student answers, private keys, or sensitive student profile data.

In a future production integration, this off-chain hash can be compared against a hash stored by Credara Contracts.
