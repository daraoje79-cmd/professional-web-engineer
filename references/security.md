# Security reference

## Headers (set at server or CDN, verify with a header scanner)
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- `Content-Security-Policy`: start strict (`default-src 'self'`), use nonces or hashes for inline scripts, allow only needed third parties. No `unsafe-eval`. Avoid `unsafe-inline` for scripts.
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy`: disable camera, microphone, geolocation unless needed
- `frame-ancestors 'none'` (CSP) or `X-Frame-Options: DENY`
- `Cross-Origin-Opener-Policy: same-origin`

## Application
- Validate all input on the server (schema validation, e.g. Zod). Encode output. Parameterized queries only.
- Forms: CSRF protection, honeypot plus rate limiting, bot protection (Turnstile or similar, only with user consent to the vendor), server-side email header injection defense.
- Auth if present: use a vetted library or provider, hashed passwords (argon2/bcrypt), secure, HttpOnly, SameSite cookies, session rotation, MFA option.
- Secrets: only in environment variables or secret manager. `.env` in `.gitignore`. Scan repo for leaked keys (gitleaks). Nothing secret in client bundles (`NEXT_PUBLIC_` and similar are public).
- Dependencies: lockfile committed, `npm audit` clean of high and critical, pin and update regularly, remove unused packages. Subresource Integrity for any third-party script.
- Production source maps removed or not publicly served (upload to error tracker privately instead). Disable framework debug modes and `X-Powered-By`.
- Uploads: type and size limits, scan, store outside web root.
- CORS: explicit origins, never `*` with credentials.
- Cookies and consent: no non-essential cookies or trackers before consent where law requires.
- Do not expose stack traces, directory listings, `.git`, or backup files.

## Verify
Header scan (securityheaders.com or `curl -I`), `npm audit`, gitleaks, OWASP ZAP baseline scan if available, manual test of forms with malicious input.
