# Analytics

`GET /analytics/summary` exposes operational counts derived from the mock credential store.

- `totalCertificates`: all mock certificate records.
- `validCertificates`: records with `status` set to `valid`.
- `revokedCertificates`: records with `status` set to `revoked`.
- `expiredCertificates`: records with `status` set to `expired`.
- `activeIssuers`: issuer records with `status` set to `active`.
- `verificationReadyCount`: valid certificates that can currently verify successfully in mock mode.

Future analytics can add issuer-level breakdowns, date ranges, CSV export, and portal usage metrics.
