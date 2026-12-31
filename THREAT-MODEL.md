# Threat Model — AHMED.OS

- **Scope**: Public GitHub repository (`ahmedalawar/ahmed-os`) and Next.js (`15.5.31`) production web application.
- **Methodology**: Pragmatic STRIDE + OWASP Top 10:2025 / OWASP ASVS 5.0.0 alignment.
- **Last Reviewed**: `2026-12-31`

---

## 1. Assets

| Asset | Sensitivity | Why It Matters |
| :--- | :--- | :--- |
| **Professional Identity & Reputation** | High | Defacement, injected scripts, or spoofed links directly harm recruiter and employer trust. |
| **Repository Integrity (`ahmedalawar/ahmed-os`)** | High | Compromised source code, CI workflows, or dependencies could turn a public portfolio into a malware/phishing host. |
| **Visitor Browser Session & Device** | High | Visitors (recruiters, engineers) should never face XSS, tabnabbing, clickjacking, or drive-by downloads. |
| **Static Resume PDF (`/Ahmed_Alawar_CV.pdf`)** | Public (Professional) | Contains intentionally public career details; must be delivered safely without MIME sniffing or framing abuse. |
| **GitHub Actions CI/CD Runner (`GITHUB_TOKEN`)** | Medium | Scoped token during CI execution must never be exfiltrated by unpinned third-party actions or untrusted PR code. |

*Non-existent assets (explicitly out of scope)*: No user database, no customer PII store, no authentication credentials/sessions, no payment instruments, no private backend APIs.

---

## 2. Entry Points

1. **HTTP GET `/` and dynamic unknown paths (`/*`)** — Processed by `src/middleware.ts` and Next.js App Router (`layout.tsx`, `page.tsx`, `not-found.tsx`).
2. **Static public assets** — `/Ahmed_Alawar_CV.pdf`, `/icon.svg`, `/_next/static/*`.
3. **Interactive Portfolio Terminal (`#terminal-input`)** — Client-side text input processed by `sanitizeTerminalInput()` and strict `COMMAND_ALLOWLIST`.
4. **Command Palette (`Ctrl+K`) search input** — Client-side text filter against static navigation commands.
5. **External GitHub REST API response** — Unauthenticated browser `fetch` to `https://api.github.com/users/ahmedalawar/repos`, treated as untrusted external JSON and validated via `validateGitHubReposPayload()`.
6. **GitHub Repository & Pull Requests** — Public PRs, Issues, and `.github/workflows/security.yml` CI triggers.

---

## 3. Trust Boundaries

```text
[ Untrusted Visitor Browser / URL Params ]
        │
        ▼  (TB-1: HTTP Edge / Next.js Middleware + CSP Nonce + Security Headers)
[ Next.js Production Runtime (Stateless Read-Only App) ]
        │
        ▼  (TB-2: Browser Client Execution + Strict Input Validation)
[ Interactive UI Components (Terminal, Command Palette, GitHub Feed) ]
        │
        ▼  (TB-3: External Network Boundary — Unauthenticated HTTPS)
[ Third-Party Public API: https://api.github.com ]

[ Untrusted External Contributors / PRs / Third-Party Actions ]
        │
        ▼  (TB-4: GitHub Repository & Actions Runner Boundary)
[ GitHub Actions CI/CD + main Branch (Least Privilege + SHA-Pinned Actions) ]
```

---

## 4. Potential Threat Actors

- **Opportunistic Web Scanners & Botnets**: Automated probes targeting known Next.js CVEs, misconfigured endpoints, exposed `.env` files, or missing security headers.
- **Supply-Chain Attackers**: Compromised npm packages or mutable GitHub Action tags (`@v*`) injecting malicious code at build/CI time.
- **Malicious Third-Party / Compromised API Data**: Unexpected or tampered JSON payloads from external APIs attempting XSS or malicious `javascript:`/`https://evil` link injection.
- **Phishing / Clickjacking Actors**: Embedding the portfolio in a hidden `<iframe>` or abusing reverse tabnabbing on external links.
- **Accidental Self-Exposure (Developer Mistake)**: Committing `.env`, private keys, or personal phone numbers/documents to a public repository.

---

## 5. Threat Scenarios & Mitigations

| ID | Threat Scenario (STRIDE / OWASP) | Likelihood | Impact | Mitigations Implemented | Residual Risk |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **T1** | **Reflected / DOM XSS via URL parameters, Terminal, or Command Palette** (Tampering / A05) | Low | High | React auto-escaping; zero `dangerouslySetInnerHTML`/`eval`/`Function`; `sanitizeTerminalInput()` + strict `COMMAND_ALLOWLIST`; per-request cryptographic CSP `script-src 'self' 'nonce-...' 'strict-dynamic'`; Playwright regression tests (`tests/security.spec.ts` #2–#4). | Low — `style-src 'unsafe-inline'` remains documented for Framer Motion animations. |
| **T2** | **Malicious Link or XSS Injection via GitHub API Response** (Tampering / A05) | Low | High | `validateGitHubReposPayload()` strictly enforces `https://github.com/ahmedalawar/<repo>`, drops `javascript:`/off-origin URLs, strips control chars, caps counts; verified by Playwright tampering test (#6) & unit tests. | Very Low. |
| **T3** | **Known Framework / Dependency Vulnerability (e.g., Next.js RCE/SSRF)** (Elevation / A03) | Medium | Critical | Patched `next@15.5.31` + `postcss@^8.5.35` override (0 vulnerabilities); `images.unoptimized: true` disables `/_next/image`; CI `npm audit --audit-level=high` + `.github/dependabot.yml` weekly alerts. | Low — requires ongoing dependency maintenance when new CVEs are disclosed. |
| **T4** | **CI/CD Supply-Chain Compromise via Mutable Action Tags** (Tampering / A03) | Medium | High | All GitHub Actions pinned to verified 40-char commit SHAs; minimal `permissions: contents: read`; CodeQL (`actions` + `javascript-typescript`); SHA-pinning check in `security:check`. | Low — `main` branch protection still requires manual activation by repo owner. |
| **T5** | **Clickjacking, MIME Sniffing & Cross-Origin Data Leaks** (Spoofing / A02) | Low | Medium | `frame-ancestors 'none'`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `COOP: same-origin`, `COEP: credentialless`, `CORP: same-origin`, `Permissions-Policy`, `Referrer-Policy` enforced across pages, `/icon.svg`, `/favicon.ico`, `/_next/static/*`, and `/Ahmed_Alawar_CV.pdf`. | Very Low. |
| **T6** | **Accidental Secret or Private Data Leak in Public Repo** (Info Disclosure / A04) | Low | Critical | `.gitignore` blocks `.env*`/keys/certs; GitHub Secret Scanning + Push Protection enabled; `gitleaks/gitleaks-action` in CI + local `npm run security:secrets` + client bundle scanner; zero secrets used by the app. | Low — owner must never paste secrets into commits or overwrite `public/Ahmed_Alawar_CV.pdf` with sensitive private IDs without review. |
| **T7** | **GitHub API Rate-Limit / Outage Denial of Feature** (DoS / A10) | Medium | Low | 8-second `AbortController` timeout, explicit `403`/`429` handling, and graceful fallback to verified static snapshot (`FALLBACK_GITHUB_REPOS`) with zero error stack leakage. | Low (acceptable for public unauthenticated feed). |
| **T8** | **Transport Downgrade / Missing HTTPS in Production** (Info Disclosure / A04) | Low | Medium | Conditional HSTS (`max-age=63072000; includeSubDomains; preload`) + `upgrade-insecure-requests` activate automatically on HTTPS production hosts. | Medium until deployed behind a verified HTTPS host (Vercel/Cloudflare/Nginx TLS) and confirmed live. |
