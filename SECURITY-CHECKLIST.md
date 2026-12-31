# Security Checklist — AHMED.OS

**Audit Date**: `2026-12-31`  
**Repository**: `https://github.com/ahmedalawar/ahmed-os` (Public)

---

## 1. Repository Security
- [x] `.gitignore` excludes `.env`, `.env.*`, `*.pem`, `*.key`, `node_modules/`, `.next/`, and test/ZAP reports.
- [x] Zero `.env` files, API keys, private keys, or database credentials in working tree or Git history (`2` commits audited).
- [x] GitHub Secret Scanning enabled (`0` alerts) and Push Protection enabled.
- [x] `public/Ahmed_Alawar_CV.pdf` verified free of personal phone numbers or private IDs while preserving full career history.
- [ ] **Manual Action Required**: Enable GitHub **Branch Protection Rules** (or Repository Rulesets) on `main` requiring pull requests and passing `Security & DevSecOps Pipeline` checks before merge.
- [ ] **Manual Action Required**: Enable **Secret Scanning non-provider patterns** and **validity checks** in GitHub Settings → Code security.

## 2. Application Security (OWASP Top 10:2025 & ASVS 5.0.0)
- [x] Minimal attack surface: no database, no authentication/sessions, no backend mutation routes, no file uploads.
- [x] Zero usage of `eval()`, `new Function()`, `dangerouslySetInnerHTML`, `.innerHTML`, `document.write()`, or `child_process`.
- [x] Interactive terminal uses `sanitizeTerminalInput()` (control-char strip, 120-char cap) and strict `COMMAND_ALLOWLIST`.
- [x] External GitHub API responses strictly validated by `validateGitHubReposPayload()` (enforces `https://github.com/ahmedalawar/*`, drops `javascript:`/off-origin URLs, 8s timeout, safe `403`/`429`/`500` fallback).
- [x] All `target="_blank"` external links enforce `rel="noopener noreferrer"`.
- [x] Custom `error.tsx`, `global-error.tsx`, and `not-found.tsx` hide stack traces and internal paths.
- [x] Next.js `images: { unoptimized: true }` disables `/_next/image` SSRF/DoS surface.
- [x] `productionBrowserSourceMaps: false` and `poweredByHeader: false` configured and verified.

## 3. Production HTTP Security Headers
- [x] Per-request cryptographic CSP nonce (`script-src 'self' 'nonce-...' 'strict-dynamic'`, no `'unsafe-eval'` in production).
- [x] CSP `style-src 'self' 'unsafe-inline'` exception documented for Framer Motion animations.
- [x] `frame-ancestors 'none'` + `X-Frame-Options: DENY`.
- [x] `X-Content-Type-Options: nosniff` across `/`, `/icon.svg`, `/favicon.ico`, `/_next/static/*`, and `/Ahmed_Alawar_CV.pdf`.
- [x] `Referrer-Policy: strict-origin-when-cross-origin`.
- [x] `Permissions-Policy` disabling camera, microphone, geolocation, browsing-topics, payment, and USB across pages and static assets.
- [x] `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Embedder-Policy: credentialless`, and `Cross-Origin-Resource-Policy: same-origin`.
- [x] `Strict-Transport-Security` (`max-age=63072000; includeSubDomains; preload`) + `upgrade-insecure-requests` enabled strictly on HTTPS production requests.

## 4. Dependency & Supply-Chain Security
- [x] `npm audit --audit-level=high` reports **0 vulnerabilities** (`next@15.5.31`, `postcss@^8.5.35` override).
- [x] `package-lock.json` integrity verified: 419/419 locked packages resolve strictly to `https://registry.npmjs.org/` with valid integrity hashes.
- [x] Zero unnecessary third-party tracking scripts or external font CDNs (fonts bundled locally via `@fontsource/*`).
- [x] `.github/dependabot.yml` configured and published for weekly `npm` and `github-actions` updates.
- [ ] **Manual Action Required**: Enable **Dependabot alerts** and **Dependabot security updates** in GitHub Settings → Code security.
- [ ] **Future Maintenance**: Plan ESLint migration (`eslint@9.39.5` deprecation notice & `next lint` deprecation ahead of Next.js 16).

## 5. CI/CD Security Automation (`.github/workflows/security.yml`)
- [x] Least-privilege `permissions: contents: read` at workflow and job level (only CodeQL adds `security-events: write`).
- [x] Zero `pull_request_target` workflows or untrusted input shell interpolations.
- [x] All third-party GitHub Actions pinned to verified 40-char commit SHAs (CodeQL Alert #1 `actions/unpinned-tag` closed — 0 open alerts in Run `#52938773744`).
- [x] Gitleaks full-history secret scanning job published and verified **PASS** in Run `#52938773744`.
- [x] `zaproxy/action-baseline` upgraded to verified SHA for `v0.15.0` and verified **PASS** in Run `#52938773744` (`PASS: 68 / WARN-NEW: 3 / FAIL-NEW: 0`).
- [x] Automated `npm audit`, `typecheck`, `lint`, `test:unit`, `security:secrets`, `security:check`, CodeQL (`javascript-typescript` + `actions`), Playwright security tests, and OWASP ZAP Baseline included.

## 6. Hosting & Deployment Security (Pending First Deployment)
- [ ] **Not Yet Deployed**: Repository currently has `0` deployments and `has_pages: false`.
- [ ] Deploy behind HTTPS with automatic HTTP → HTTPS redirection (e.g., Vercel or Nginx + Let's Encrypt).
- [ ] Verify live production HTTPS headers (`HSTS`, `CSP nonce`, `upgrade-insecure-requests`, TLS 1.2/1.3) after deployment.
- [ ] Disable public indexing or restrict access on non-production preview deployments if configured on hosting provider.
- [ ] Confirm zero server-side admin panels or debug routes exist on the production host.
