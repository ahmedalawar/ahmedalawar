# Public Repository & Production Security Audit Report — AHMED.OS

- **Audit Date**: `2026-12-31`
- **Public Repository Audited**: `https://github.com/ahmedalawar/ahmed-os` (`main`, verified CI Run `#52938773744` on commit `48b9ca8f`)
- **Framework & Runtime**: `Next.js 15.5.31`, `React 19.3.1`, `TypeScript 5.9.3`, `Node.js v22.14.0`
- **Standards Referenced**: OWASP Top 10:2025, OWASP ASVS 5.0.0, Next.js Production Security Guidance
- **Deployment State**: Local production instance verified (`http://127.0.0.1:3000`); public production hosting **not yet deployed** (`deployments: 0`, `has_pages: false`)
- **CI Pipeline Status**: All **7/7 GitHub Actions security jobs PASSED** in Run `#52938773744` (`0` open CodeQL alerts, `0` secret alerts, `0` npm vulnerabilities, OWASP ZAP `PASS: 68 / WARN-NEW: 3 / FAIL-NEW: 0`).

---

## 1. Audit Findings Summary (Pre-Remediation → Post-Remediation)

| ID | Severity | Finding | Affected File / Scope | Status | Remediation Performed / Required |
| :- | :--- | :--- | :--- | :--- | :--- |
| **F-01** | **Critical** *(initial)* | Known RCE, SSRF, CSP-nonce XSS, cache-poisoning & image-optimizer vulnerabilities in `next@15.2.3` + High advisories in transitive `sharp` (`<=0.35.5-rc.1`) & `postcss` (`<=8.5.22`) | `package.json`, `package-lock.json` | **REMEDIATED & VERIFIED** | Upgraded `next` to `15.5.31` and pinned transitive `postcss` to `^8.5.35` via `overrides`. Verified `npm audit` → **0 vulnerabilities**. |
| **F-02** | **Medium** | **GitHub CodeQL Alert #1 (`actions/unpinned-tag`, CWE-829)**: Mutable tags (`@v4`, `@v3`, `zaproxy/action-baseline@v0.12.0`) used in `.github/workflows/security.yml` | `.github/workflows/security.yml` | **REMEDIATED & VERIFIED IN CI** | Pinned all 6 actions (`checkout`, `setup-node`, `upload-artifact`, `codeql-action`, `zaproxy/action-baseline@v0.15.0`, `gitleaks/gitleaks-action@v2`) to verified 40-char commit SHAs + added automated SHA-pinning check to `security:check`. Verified in Run `#52938773744`: **0 open CodeQL alerts**. |
| **F-03** | **Medium** | **OWASP ZAP Baseline CI Failure + Missing Static/404 Security Headers**: `zaproxy/action-baseline@v0.12.0` failed on deprecated GitHub Artifact v3 upload; ZAP also flagged missing `CSP` on `/favicon.ico` (`[10038]`), missing `X-Content-Type-Options` on `/icon.svg` (`[10021]`), missing `Permissions-Policy` on `/_next/static/*.js` (`[10063]`), and missing `COEP` (`[90004]`) | `next.config.ts`, `src/middleware.ts`, `.github/workflows/security.yml` | **REMEDIATED & VERIFIED IN CI** | Hardened `next.config.ts` (`BASE_STATIC_HEADERS` on `/icon.svg`, `/Ahmed_Alawar_CV.pdf`, `/_next/static/:path*`), included `/favicon.ico` in `src/middleware.ts` matcher, added `Cross-Origin-Embedder-Policy: credentialless`, upgraded ZAP action to verified SHA for `v0.15.0`. Verified in Run `#52938773744`: **PASS** (`PASS: 68 / WARN-NEW: 3 / FAIL-NEW: 0`; all 4 header rules now **PASS**). |
| **F-04** | **Medium** | **Unprotected `main` Branch on Public Repository**: `main` branch has `protected: false` | GitHub Repo Settings (`ahmedalawar/ahmed-os`) | **MANUAL ACTION REQUIRED** | Enable Branch Protection / Rulesets on `main` requiring PR reviews and passing CI security checks before merge. |
| **F-05** | **Medium** | **Dependabot Alerts & Security Updates Disabled** and missing `.github/dependabot.yml` | GitHub Repo Settings & `.github/dependabot.yml` | **PARTIALLY REMEDIATED (MANUAL ACTION REQUIRED)** | Published `.github/dependabot.yml` (npm + github-actions weekly; Dependabot active and opening update PRs). Owner should also enable Dependabot Alerts & Security Updates in GitHub Settings → Code security. |
| **F-06** | **Low** | **No Automated Gitleaks CI Job** in `.github/workflows/security.yml` (relied only on GitHub built-in Secret Scanning) | `.github/workflows/security.yml`, `scripts/secret-scan.mjs` | **REMEDIATED & VERIFIED IN CI** | Published full-history `gitleaks/gitleaks-action` job pinned to verified SHA (`ff98106e...`) and local redacted `npm run security:secrets` scanner. Verified **PASS** in Run `#52938773744`. |
| **F-07** | **Low** | **GitHub Secret Scanning Extended Checks Disabled**: `secret_scanning_non_provider_patterns` and `secret_scanning_validity_checks` are `disabled` | GitHub Repo Settings | **MANUAL ACTION REQUIRED** | Enable both toggles under GitHub Settings → Code security. |
| **F-08** | **Low** | **CSP `style-src 'unsafe-inline'`** (flagged by ZAP `[10055]`) & `eslint@9.39.5` / `next lint` deprecation warnings | `src/middleware.ts`, `package.json` | **ACCEPTED / TRACKED** | `style-src 'unsafe-inline'` is required for Framer Motion inline animation styles (no user input enters styles). Tracked for future CSS-animation refactor and ESLint CLI migration ahead of Next.js 16. |
| **F-09** | **Informational** | **CV Privacy Preservation Note**: Original user CV contained a personal mobile phone number; `public/Ahmed_Alawar_CV.pdf` was intentionally kept free of personal phone numbers while preserving 100% of career history | `public/Ahmed_Alawar_CV.pdf` (preserved untouched) | **REVIEWED — NO MODIFICATION** | Preserved `public/Ahmed_Alawar_CV.pdf` untouched per owner instructions. If replacing it with the original styled PDF, consider keeping a privacy-friendly public copy without personal phone/address details. |

---

## 2. Complete Test Execution Matrix

| # | Test Name | Tool Used | Command / Procedure | Result | Severity | Evidence | Last Tested |
| :- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Dependency Vulnerability Audit | `npm audit` | `npm run security:audit` (`npm audit --audit-level=high`) | **PASS** | Critical / High | `audited 368 packages — found 0 vulnerabilities` (local & CI Run `#52938773744`). | 2026-12-31 |
| 2 | Lockfile Registry & Integrity Audit | Node JSON verification | Inspected `package-lock.json` | **PASS** | High | `419` locked packages: `0` non-npmjs registries, `0` missing sha512 integrity hashes, `0` non-HTTPS URLs. | 2026-12-31 |
| 3 | Public GitHub Repo Secret & History Audit | Gitleaks (`gitleaks/gitleaks-action`) + GitHub Secret Scanning + `scripts/secret-scan.mjs` | CI Run `#52938773744` (Job `163899436520`) & `npm run security:secrets` | **PASS** | Critical | Gitleaks full-history scan **PASSED** in CI; `0` GitHub Secret Scanning alerts; `0` credentials, keys, tokens, or private phone numbers across all commits and workspace files. | 2026-12-31 |
| 4 | TypeScript & ESLint Static Checks | `tsc`, `next lint` | `npm run typecheck && npm run lint` | **PASS** | Medium | `0` TypeScript errors (`strict: true`); `✔ No ESLint warnings or errors`. | 2026-12-31 |
| 5 | Security Unit Tests (`src/lib/security.ts`) | Node Test Runner (`node --test`) | `npm run test:unit` | **PASS** | High | `4/4` unit test suites passed (`sanitizeTerminalInput`, `isSafeExternalUrl`, `isSafeGitHubRepoUrl`, `validateGitHubReposPayload`). | 2026-12-31 |
| 6 | Static Sinks, Bundle Secrets, Source Maps, Action SHA Pinning & Live Headers | `scripts/security-config-check.mjs` | `BASE_URL=http://127.0.0.1:3000 npm run security:check` | **PASS** | High | `8/8` passed: `.gitignore`, zero `.env`/keys, 24 `src/` files clean, `rel="noopener noreferrer"`, 100% 40-char Action SHA pinning, 0 `.map` files, 20 JS bundles clean, live HTTP/HTTPS/PDF/`/icon.svg`/`/favicon.ico` headers verified. | 2026-12-31 |
| 7 | Browser Security Suite (XSS, Terminal Injection, Palette, Links, GitHub API Tampering/Rate-Limit, 404, Static Headers) | Playwright (`tests/security.spec.ts`) | `BASE_URL=http://127.0.0.1:3000 npm run test:security` | **PASS** | High | `9/9` Playwright browser security tests passed locally and in CI Run `#52938773744`. | 2026-12-31 |
| 8 | GitHub CodeQL SAST (`javascript-typescript`) | GitHub CodeQL v2.27.7 | GitHub Actions Run `#52938773744` (Job `163899436349`) | **PASS** | High | Completed with `0` JavaScript/TypeScript alerts. | 2026-12-31 |
| 9 | GitHub CodeQL SAST (`actions`) | GitHub CodeQL v2.27.7 | GitHub Actions Run `#52938773744` (Job `163899436146`) | **PASS** | Medium | Initial Alert #1 (`actions/unpinned-tag`, CWE-829) resolved by pinning all actions to 40-char commit SHAs. Verified **0 open CodeQL alerts** in Run `#52938773744`. | 2026-12-31 |
| 10 | OWASP ZAP Passive Baseline Scan | OWASP ZAP (`zaproxy/action-baseline@v0.15.0`) | GitHub Actions Run `#52938773744` (Job `163899436252`) | **PASS** | Medium | **`PASS: 68`, `FAIL-NEW: 0`, `WARN-NEW: 3`**. All 4 prior header gaps (`[10021]`, `[10038]`, `[10063]`, `[90004]`) now **PASS**. Only 3 expected/informational warnings remain (`Non-Storable Content [10049]` for dynamic CSP nonces, `CSP: style-src unsafe-inline [10055]` for Framer Motion, `Sec-Fetch-Dest [90005]` spider notice). | 2026-12-31 |
| 11 | Production Hosting TLS / HTTPS / DNS / Preview Exposure | Live Hosting Inspection | `gh api repos/ahmedalawar/ahmed-os/deployments` | **NOT TESTED** | Medium | Repository is not yet deployed (`deployments: 0`, `has_pages: false`, `homepage: null`). Must be verified immediately after first production deployment. | N/A |
| 12 | SQL Injection (SQLi) | Architecture Audit | Codebase & dependency inspection | **NOT APPLICABLE** | N/A | No database, SQL driver, or ORM exists. | 2026-12-31 |
| 13 | Broken Authentication / Session Management | Architecture Audit | Codebase & route inspection | **NOT APPLICABLE** | N/A | No login, user accounts, cookies, or session management exist. | 2026-12-31 |
| 14 | Cross-Site Request Forgery (CSRF) | Architecture Audit | Codebase & route inspection | **NOT APPLICABLE** | N/A | No session cookies, backend forms, or state-changing server endpoints exist. | 2026-12-31 |
| 15 | Server-Side Broken Access Control / IDOR | Architecture Audit | Codebase & route inspection | **NOT APPLICABLE** | N/A | All data is intentionally public portfolio content with no private records. | 2026-12-31 |
| 16 | Server-Side Request Forgery (SSRF) | Architecture Audit | Codebase & `next.config.ts` inspection | **NOT APPLICABLE** | N/A | No server-side outbound URL fetching; Next.js `/_next/image` optimizer explicitly disabled (`images.unoptimized: true`). | 2026-12-31 |
| 17 | Server-Side Open Redirects | Architecture Audit | Codebase & middleware inspection | **NOT APPLICABLE** | N/A | No redirect endpoints or `?redirect=` query parameters exist; external URLs strictly validated. | 2026-12-31 |

---

## 3. Remaining Risks

1. **Unconfigured GitHub Repository Settings**: `main` branch protection, Dependabot alerts/updates, and extended secret scanning options require manual owner configuration in GitHub Settings.
2. **Unverified Live Production Host**: TLS, HTTP → HTTPS redirect, DNS, and live production HSTS cannot be verified until the site is deployed to a production host.
3. **Documented CSP Trade-off**: `style-src 'unsafe-inline'` remains necessary for Framer Motion runtime animations.
4. **Inherent Limits of Automated Scanning**: Passing automated checks does not prove complete security; ongoing dependency patching and review of CI alerts remain essential.
