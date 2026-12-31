import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "src");
const NEXT_STATIC_DIR = path.join(ROOT, ".next", "static");

const failures = [];
const passes = [];

function pass(name, detail) {
  passes.push({ name, detail });
  console.log(`[PASS] ${name}: ${detail}`);
}

function fail(name, detail) {
  failures.push({ name, detail });
  console.error(`[FAIL] ${name}: ${detail}`);
}

function walkFiles(dir, predicate) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (["node_modules", ".next", ".git", "playwright-report", "test-results"].includes(entry.name)) {
        continue;
      }
      results.push(...walkFiles(full, predicate));
    } else if (!predicate || predicate(full)) {
      results.push(full);
    }
  }
  return results;
}

// 1. Verify .gitignore excludes .env files and secrets
const gitignorePath = path.join(ROOT, ".gitignore");
if (!fs.existsSync(gitignorePath)) {
  fail("Gitignore Secret Exclusion", ".gitignore file is missing");
} else {
  const gitignore = fs.readFileSync(gitignorePath, "utf8");
  const requiredPatterns = [".env", ".env.*", "*.pem", "*.key"];
  const missing = requiredPatterns.filter((p) => !gitignore.includes(p));
  if (missing.length > 0) {
    fail("Gitignore Secret Exclusion", `Missing patterns in .gitignore: ${missing.join(", ")}`);
  } else {
    pass("Gitignore Secret Exclusion", "All required secret/env exclusion patterns present");
  }
}

// 2. Check no real .env files or private keys exist in repository root
const rootEntries = fs.readdirSync(ROOT);
const forbiddenRootFiles = rootEntries.filter(
  (name) =>
    (name === ".env" || (name.startsWith(".env.") && name !== ".env.example")) ||
    /\.(pem|key|p12|pfx)$/i.test(name)
);
if (forbiddenRootFiles.length > 0) {
  fail("Uncommitted Secret Files", `Sensitive files found in project root: ${forbiddenRootFiles.join(", ")}`);
} else {
  pass("Uncommitted Secret Files", "No .env or private key files present in project root");
}

// 3. Static source scan for forbidden sinks, dynamic execution, and secret patterns
const srcFiles = walkFiles(SRC_DIR, (f) => /\.(ts|tsx|js|jsx|mjs)$/.test(f));
const forbiddenPatterns = [
  { name: "eval() call", regex: /\beval\s*\(/ },
  { name: "Function constructor", regex: /\bnew\s+Function\s*\(/ },
  { name: "dangerouslySetInnerHTML", regex: /\bdangerouslySetInnerHTML\b/ },
  { name: "innerHTML assignment", regex: /\.innerHTML\s*=/ },
  { name: "document.write", regex: /\bdocument\.write\s*\(/ },
  { name: "child_process import", regex: /\bchild_process\b/ },
  { name: "NEXT_PUBLIC secret leak", regex: /NEXT_PUBLIC_[A-Z0-9_]*(SECRET|KEY|TOKEN|PASSWORD|PRIVATE)/ },
  { name: "Hardcoded AWS Access Key", regex: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: "Hardcoded GitHub PAT", regex: /\b(ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{36,}\b/ },
  { name: "Private key block", regex: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
];

const staticHits = [];
for (const file of srcFiles) {
  const content = fs.readFileSync(file, "utf8");
  for (const rule of forbiddenPatterns) {
    if (rule.regex.test(content)) {
      staticHits.push(`${path.relative(ROOT, file)} matched ${rule.name}`);
    }
  }
}

if (staticHits.length > 0) {
  fail("Static Forbidden Sink & Secret Scan", staticHits.join("; "));
} else {
  pass("Static Forbidden Sink & Secret Scan", `Scanned ${srcFiles.length} source files cleanly`);
}

// 4. Verify all target="_blank" anchors in src/ include rel="noopener noreferrer"
const unsafeBlankLinks = [];
for (const file of srcFiles) {
  const content = fs.readFileSync(file, "utf8");
  const tagMatches = content.match(/<a\b[\s\S]*?>/g) ?? [];
  for (const tag of tagMatches) {
    if (/target\s*=\s*["']_blank["']/.test(tag)) {
      const hasNoopener = /rel\s*=\s*["'][^"']*noopener[^"']*["']/.test(tag);
      const hasNoreferrer = /rel\s*=\s*["'][^"']*noreferrer[^"']*["']/.test(tag);
      if (!hasNoopener || !hasNoreferrer) {
        unsafeBlankLinks.push(path.relative(ROOT, file));
      }
    }
  }
}
if (unsafeBlankLinks.length > 0) {
  fail("External Link Tabnabbing Check", `Missing rel="noopener noreferrer" in: ${unsafeBlankLinks.join(", ")}`);
} else {
  pass("External Link Tabnabbing Check", "All target=\"_blank\" links enforce rel=\"noopener noreferrer\"");
}

// 4b. Verify all GitHub Actions workflows pin third-party actions to full 40-char commit SHAs
const workflowsDir = path.join(ROOT, ".github", "workflows");
const unpinnedActions = [];
if (fs.existsSync(workflowsDir)) {
  const workflowFiles = walkFiles(workflowsDir, (f) => /\.(yml|yaml)$/.test(f));
  for (const wf of workflowFiles) {
    const content = fs.readFileSync(wf, "utf8");
    const usesLines = content.match(/^\s*-?\s*uses:\s*([^\s#]+)/gm) ?? [];
    for (const line of usesLines) {
      const ref = line.replace(/^\s*-?\s*uses:\s*/, "").trim();
      if (ref.startsWith("./") || ref.startsWith("docker://")) continue;
      if (!/@[0-9a-f]{40}$/i.test(ref)) {
        unpinnedActions.push(`${path.relative(ROOT, wf)} -> ${ref}`);
      }
    }
  }
}
if (unpinnedActions.length > 0) {
  fail("GitHub Actions SHA Pinning", `Unpinned action refs: ${unpinnedActions.join(", ")}`);
} else {
  pass("GitHub Actions SHA Pinning", "All GitHub Actions workflows pin actions to full 40-character commit SHAs");
}

// 5. Verify production client bundle has no exposed source maps or secrets
if (fs.existsSync(NEXT_STATIC_DIR)) {
  const staticAssets = walkFiles(NEXT_STATIC_DIR);
  const sourceMaps = staticAssets.filter((f) => f.endsWith(".map"));
  if (sourceMaps.length > 0) {
    fail("Production Source Map Exposure", `Found ${sourceMaps.length} .map files in .next/static`);
  } else {
    pass("Production Source Map Exposure", "Zero browser source maps emitted in .next/static");
  }

  const jsBundles = staticAssets.filter((f) => f.endsWith(".js"));
  const secretBundleHits = [];
  const bundleSecretRegexes = [
    /\bAKIA[0-9A-Z]{16}\b/,
    /\b(ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{36,}\b/,
    /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
    /NEXT_PUBLIC_[A-Z0-9_]*(SECRET|KEY|TOKEN|PASSWORD|PRIVATE)/,
  ];
  for (const bundle of jsBundles) {
    const content = fs.readFileSync(bundle, "utf8");
    for (const regex of bundleSecretRegexes) {
      if (regex.test(content)) {
        secretBundleHits.push(path.relative(ROOT, bundle));
      }
    }
  }
  if (secretBundleHits.length > 0) {
    fail("Client Bundle Secret Check", `Potential secret found in bundles: ${secretBundleHits.join(", ")}`);
  } else {
    pass("Client Bundle Secret Check", `Scanned ${jsBundles.length} production client JS bundles cleanly`);
  }
} else {
  fail("Production Build Verification", ".next/static directory missing — run `npm run build` first");
}

// 6. Optional live header check when BASE_URL is provided
const baseUrl = process.env.BASE_URL;
if (baseUrl) {
  try {
    const httpRes = await fetch(baseUrl, { redirect: "manual" });
    const csp = httpRes.headers.get("content-security-policy") ?? "";
    const xcto = httpRes.headers.get("x-content-type-options") ?? "";
    const rp = httpRes.headers.get("referrer-policy") ?? "";
    const pp = httpRes.headers.get("permissions-policy") ?? "";
    const xfo = httpRes.headers.get("x-frame-options") ?? "";
    const coep = httpRes.headers.get("cross-origin-embedder-policy") ?? "";
    const xpb = httpRes.headers.get("x-powered-by");
    const httpHsts = httpRes.headers.get("strict-transport-security");

    const headerErrors = [];
    if (!csp.includes("default-src 'self'")) headerErrors.push("CSP missing default-src 'self'");
    if (!csp.includes("frame-ancestors 'none'")) headerErrors.push("CSP missing frame-ancestors 'none'");
    if (!csp.includes("'nonce-")) headerErrors.push("CSP missing per-request script nonce");
    if (csp.includes("'unsafe-eval'")) headerErrors.push("Production CSP must not contain 'unsafe-eval'");
    if (xcto.toLowerCase() !== "nosniff") headerErrors.push(`Invalid X-Content-Type-Options: ${xcto}`);
    if (!rp) headerErrors.push("Missing Referrer-Policy");
    if (!pp) headerErrors.push("Missing Permissions-Policy");
    if (xfo.toUpperCase() !== "DENY") headerErrors.push(`Invalid X-Frame-Options: ${xfo}`);
    if (coep.toLowerCase() !== "credentialless") headerErrors.push(`Invalid COEP: ${coep}`);
    if (xpb) headerErrors.push(`X-Powered-By exposed: ${xpb}`);
    if (baseUrl.startsWith("http://") && httpHsts) {
      headerErrors.push("HSTS should not be sent over plain HTTP");
    }

    // Verify HSTS is enabled when HTTPS proxy header is present
    const httpsRes = await fetch(baseUrl, {
      redirect: "manual",
      headers: { "x-forwarded-proto": "https" },
    });
    const httpsHsts = httpsRes.headers.get("strict-transport-security") ?? "";
    const httpsCsp = httpsRes.headers.get("content-security-policy") ?? "";
    if (!httpsHsts.includes("max-age=63072000")) {
      headerErrors.push("HSTS missing on HTTPS production requests");
    }
    if (!httpsCsp.includes("upgrade-insecure-requests")) {
      headerErrors.push("CSP missing upgrade-insecure-requests on HTTPS requests");
    }

    // Verify PDF download headers
    const pdfRes = await fetch(`${baseUrl.replace(/\/$/, "")}/Ahmed_Alawar_CV.pdf`, {
      redirect: "manual",
    });
    if (pdfRes.status !== 200 || !(pdfRes.headers.get("content-type") ?? "").includes("application/pdf")) {
      headerErrors.push(`CV PDF check failed: status=${pdfRes.status}`);
    }
    if ((pdfRes.headers.get("x-content-type-options") ?? "").toLowerCase() !== "nosniff") {
      headerErrors.push("CV PDF missing X-Content-Type-Options: nosniff");
    }

    // Regression checks for OWASP ZAP static/404 findings: /icon.svg & /favicon.ico
    const iconRes = await fetch(`${baseUrl.replace(/\/$/, "")}/icon.svg`, {
      redirect: "manual",
    });
    if ((iconRes.headers.get("x-content-type-options") ?? "").toLowerCase() !== "nosniff") {
      headerErrors.push("/icon.svg missing X-Content-Type-Options: nosniff");
    }
    if (!(iconRes.headers.get("permissions-policy") ?? "").includes("camera=()")) {
      headerErrors.push("/icon.svg missing Permissions-Policy");
    }

    const favRes = await fetch(`${baseUrl.replace(/\/$/, "")}/favicon.ico`, {
      redirect: "manual",
    });
    if (!(favRes.headers.get("content-security-policy") ?? "").includes("default-src 'self'")) {
      headerErrors.push("/favicon.ico missing Content-Security-Policy");
    }

    if (headerErrors.length > 0) {
      fail("Production Security Headers", headerErrors.join("; "));
    } else {
      pass("Production Security Headers", "CSP nonce, frame-ancestors, nosniff, Referrer-Policy, Permissions-Policy, conditional HSTS & PDF headers verified");
    }
  } catch (err) {
    fail("Production Security Headers", `Failed to connect to ${baseUrl}: ${err instanceof Error ? err.message : String(err)}`);
  }
}

console.log(`\nSummary: ${passes.length} passed, ${failures.length} failed.`);
if (failures.length > 0) {
  process.exit(1);
}
