import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const IGNORED_DIRS = new Set([
  "node_modules",
  ".next",
  ".git",
  "playwright-report",
  "test-results",
  "out",
  "build",
]);

const SECRET_RULES = [
  { name: "AWS Access Key ID", regex: /\b(AKIA|ASIA)[0-9A-Z]{16}\b/g },
  { name: "GitHub Token", regex: /\b(ghp|gho|ghu|ghs|ghr|github_pat)_[A-Za-z0-9_]{20,}\b/g },
  { name: "Private Key Material", regex: /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----/g },
  { name: "Google API Key", regex: /\bAIza[0-9A-Za-z_-]{35}\b/g },
  { name: "Stripe Live Key", regex: /\bsk_live_[0-9A-Za-z]{16,}\b/g },
  { name: "Slack Token", regex: /\bxox[baprs]-[0-9A-Za-z-]{10,}\b/g },
  { name: "JWT Token", regex: /\beyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\b/g },
  { name: "Database Connection URI", regex: /\b(postgres|postgresql|mysql|mongodb(\+srv)?|redis):\/\/[^\s'"]+/gi },
];

const PII_RULES = [
  { name: "Egyptian Mobile Phone Number", regex: /\+20\d{9,11}\b/g },
];

function maskValue(val) {
  if (val.length <= 8) return "***REDACTED***";
  return `${val.slice(0, 4)}...${val.slice(-2)} (len:${val.length})`;
}

function walk(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORED_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else {
      files.push(full);
    }
  }
  return files;
}

const files = walk(ROOT);
const secretFindings = [];
const piiFindings = [];

for (const file of files) {
  const rel = path.relative(ROOT, file);
  // Skip self-definition regexes in scanner scripts
  if (rel === path.join("scripts", "secret-scan.mjs") || rel === path.join("scripts", "security-config-check.mjs")) {
    continue;
  }
  const buf = fs.readFileSync(file);
  const text = buf.toString("latin1");

  for (const rule of SECRET_RULES) {
    rule.regex.lastIndex = 0;
    let m;
    while ((m = rule.regex.exec(text)) !== null) {
      secretFindings.push({
        type: rule.name,
        file: rel,
        masked: maskValue(m[0]),
      });
    }
  }

  for (const rule of PII_RULES) {
    rule.regex.lastIndex = 0;
    let m;
    while ((m = rule.regex.exec(text)) !== null) {
      piiFindings.push({
        type: rule.name,
        file: rel,
        masked: maskValue(m[0]),
      });
    }
  }
}

console.log(`Scanned ${files.length} workspace files for secrets and unexpected PII.`);
if (piiFindings.length > 0) {
  console.warn("[WARN] PII patterns detected (review for intentional public disclosure):");
  for (const p of piiFindings) {
    console.warn(`  - ${p.type} in ${p.file} [${p.masked}]`);
  }
} else {
  console.log("[PASS] No personal phone numbers or private identifiers detected in workspace files.");
}

if (secretFindings.length > 0) {
  console.error("[FAIL] Potential secrets detected (values redacted):");
  for (const s of secretFindings) {
    console.error(`  - ${s.type} in ${s.file} [${s.masked}]`);
  }
  process.exit(1);
}

console.log("[PASS] Zero hardcoded secrets, tokens, private keys, or database credentials found.");
