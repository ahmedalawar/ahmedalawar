# Security Policy & Architecture — AHMED.OS

## 1. Security Architecture & Assumptions

**AHMED.OS** (`https://github.com/ahmedalawar/ahmed-os`) is engineered with a **minimal attack surface** aligned with **OWASP Top 10:2025**, **OWASP ASVS 5.0.0**, and Next.js production security guidance:

- **No Database or Persistence Layer**: All portfolio content is static TypeScript data (`src/data/portfolio.ts`). There is no SQL/NoSQL database, ORM, or dynamic query engine.
- **No Authentication, Sessions, or User Accounts**: The site is a public read-only professional portfolio with no login flow, cookies, JWTs, or server-side user roles.
- **No Backend API Routes or Server Actions**: Zero `/api/*` endpoints or mutating Next.js Server Actions exist.
- **No Dynamic Code Execution**: Zero usage of `eval()`, `new Function()`, `child_process`, `document.write()`, or `dangerouslySetInnerHTML`.
- **Zero Secrets Required**: Only the public unauthenticated GitHub REST API (`https://api.github.com/users/ahmedalawar/repos`) is queried client-side. No private tokens, API keys, or `.env` secrets are used or exposed via `NEXT_PUBLIC_*`.
- **Local Self-Hosted Typography & Assets**: Fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`) are bundled via `@fontsource/*` with zero external CDN or third-party tracking scripts.
- **Supported Deployment Assumptions**:
  - Production hosting runs Node.js 22+ (`next start` or managed Next.js runtime) behind TLS/HTTPS termination (TLS 1.2/1.3) that enforces HTTP → HTTPS redirection and forwards `X-Forwarded-Proto: https` when behind a reverse proxy.
  - HSTS and CSP `upgrade-insecure-requests` automatically activate on HTTPS production requests and stay disabled on plain HTTP local testing.

---

## 2. Application Attack Surface

| Surface | Exposure | Controls Implemented |
| :--- | :--- | :--- |
| Document route (`/`) & 404 routes | Public HTTP GET | Per-request 128-bit CSP nonce (`src/middleware.ts`), strict browser security headers, React auto-escaping, custom non-leaking `not-found.tsx` / `error.tsx` |
| Static assets (`/Ahmed_Alawar_CV.pdf`, `/icon.svg`, `/_next/static/*`) | Public HTTP GET | `X-Content-Type-Options: nosniff`, `Permissions-Policy`, `COOP`, `COEP: credentialless`, `CORP: same-origin`, `X-Frame-Options: DENY`, and strict static CSP on PDF & SVG |
| Interactive Portfolio Terminal (`#terminal-input`) | Client-side input | `sanitizeTerminalInput()` (control-char stripping, 120-char limit), explicit `ReadonlySet` `COMMAND_ALLOWLIST`, zero shell execution |
| Command Palette (`Ctrl+K`) | Client-side filter | Plain-text React filtering, external URL validation via `isSafeExternalUrl()`, `noopener,noreferrer` |
| GitHub REST API Integration | Client-side HTTPS `fetch` | `validateGitHubReposPayload()` enforcing `https://github.com/ahmedalawar/*`, dropping forks & unsafe URLs, 8s `AbortController` timeout, `referrerPolicy: "no-referrer"`, graceful `403`/`429`/`500` fallback |
| Next.js Image Optimizer (`/_next/image`) | Disabled | `images: { unoptimized: true }` eliminates image-proxy SSRF/DoS surface |

---

## 3. Production HTTP Security Headers (`src/middleware.ts` & `next.config.ts`)

| Header | Policy | Purpose |
| :--- | :--- | :--- |
| `Content-Security-Policy` | `default-src 'self'; script-src 'self' 'nonce-<random>' 'strict-dynamic'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://api.github.com; media-src 'none'; worker-src 'none'; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; frame-src 'none'` (+ `upgrade-insecure-requests` on HTTPS) | Mitigates XSS, script injection, data exfiltration, and framing |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` (**HTTPS production only**) | Enforces HTTPS in production without breaking local HTTP testing |
| `X-Content-Type-Options` | `nosniff` | Prevents MIME-type sniffing across pages and static assets |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Limits referrer leakage |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), browsing-topics=(), payment=(), usb=()` | Disables unused browser capabilities |
| `X-Frame-Options` | `DENY` | Legacy clickjacking defense alongside CSP `frame-ancestors 'none'` |
| `Cross-Origin-Opener-Policy` | `same-origin` | Isolates top-level browsing context |
| `Cross-Origin-Embedder-Policy` | `credentialless` | Strengthens cross-origin isolation while permitting unauthenticated GitHub API fetch |
| `Cross-Origin-Resource-Policy` | `same-origin` | Prevents unauthorized cross-origin reads |
| `X-Powered-By` / Source Maps | Removed / Disabled | `poweredByHeader: false` and `productionBrowserSourceMaps: false` |

#### Documented CSP Exceptions
- **`style-src 'self' 'unsafe-inline'`**: Required because Framer Motion sets inline `style` transforms/opacity at runtime. No user-controlled data ever enters styles.
- **Development-only `'unsafe-eval'`**: Emitted only when `NODE_ENV !== "production"` for Next.js Fast Refresh; strictly absent in production.

---

## 4. Dependency & CI/CD Security Governance

- **Never run `npm audit fix --force` blindly**. Review advisories, inspect dependency trees (`npm ls <pkg>`), apply SemVer-compatible updates or targeted `overrides`, and re-run the full verification suite.
- **Pinned GitHub Actions**: All workflows under `.github/workflows/` pin third-party actions to verified full 40-character commit SHAs with minimal `permissions: contents: read`.
- **Dependabot**: `.github/dependabot.yml` schedules weekly security/version checks for `npm` and `github-actions`.

---

## 5. Running Security Verification Locally

```bash
npm run security:audit                                # npm audit --audit-level=high
npm run typecheck                                     # tsc --noEmit
npm run lint                                          # next lint
npm run test:unit                                     # Node security unit tests
npm run security:secrets                              # Redacted workspace secret & PII scan
npm run build                                         # Production build (no source maps)
npm run start -- -p 3000 -H 127.0.0.1                 # Start local production server
BASE_URL=http://127.0.0.1:3000 npm run security:check # Static sinks, SHA pinning, bundles, headers
BASE_URL=http://127.0.0.1:3000 npm run test:security  # 9 Playwright browser security tests
```

---

## 6. Vulnerability Reporting Procedure

To report a security issue in **AHMED.OS**, please contact the repository owner privately using the existing public contact email rather than filing a public GitHub issue:

- **Security Contact**: [ahmedalawar8@gmail.com](mailto:ahmedalawar8@gmail.com)
- **Subject**: `[SECURITY] AHMED.OS Vulnerability Report`
- **Please include**: Affected URL/file, reproduction steps, observed security impact, and any suggested fix.
- **Response Target**: Initial acknowledgment within 72 hours and coordinated disclosure after remediation.

---

## 7. Known Limitations & Remaining Risks

- Automated tests (`npm audit`, CodeQL, Gitleaks, Playwright, OWASP ZAP Baseline) substantially reduce risk but do not constitute a full manual penetration test or guarantee immunity from future zero-day CVEs.
- The portfolio is not yet deployed to a public production HTTPS host (`deployments: 0`); live TLS, HTTP → HTTPS redirection, DNS, and production HSTS must be verified immediately after initial deployment.
- See [THREAT-MODEL.md](./THREAT-MODEL.md), [SECURITY-CHECKLIST.md](./SECURITY-CHECKLIST.md), and [SECURITY-TEST-REPORT.md](./SECURITY-TEST-REPORT.md) for full threat analysis and audit evidence.
