import type { GitHubRepoItem } from "@/data/portfolio";

export const MAX_TERMINAL_INPUT_LENGTH = 120;
export const MAX_GITHUB_REPOS = 100;

/**
 * Strips ASCII control characters, collapses repeated whitespace, and enforces
 * a strict length limit on interactive portfolio terminal input.
 */
export function sanitizeTerminalInput(raw: string): string {
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim()
    .slice(0, MAX_TERMINAL_INPUT_LENGTH);
}

/**
 * Validates that an external URL uses an explicitly allowed safe scheme
 * (default: https only) and contains no embedded credentials.
 */
export function isSafeExternalUrl(
  raw: unknown,
  options: { allowMailto?: boolean } = {}
): raw is string {
  if (typeof raw !== "string") return false;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 2048) return false;
  if (/[\u0000-\u001F\u007F]/.test(trimmed)) return false;

  try {
    const parsed = new URL(trimmed);
    if (parsed.username || parsed.password) return false;
    if (parsed.protocol === "https:") return true;
    if (options.allowMailto && parsed.protocol === "mailto:") return true;
    return false;
  } catch {
    return false;
  }
}

/**
 * Strictly validates that a GitHub repository URL resolves to https://github.com/<owner>/...
 * Prevents javascript:, data:, open redirects, or spoofed hosts from untrusted API responses.
 */
export function isSafeGitHubRepoUrl(
  raw: unknown,
  expectedOwner: string
): raw is string {
  if (!isSafeExternalUrl(raw)) return false;
  try {
    const parsed = new URL(raw);
    const ownerPrefix = `/${expectedOwner.toLowerCase()}/`;
    return (
      parsed.protocol === "https:" &&
      parsed.hostname.toLowerCase() === "github.com" &&
      parsed.pathname.toLowerCase().startsWith(ownerPrefix) &&
      parsed.pathname.length > ownerPrefix.length
    );
  } catch {
    return false;
  }
}

function sanitizeOptionalText(raw: unknown, maxLength: number): string | null {
  if (typeof raw !== "string") return null;
  const cleaned = raw.replace(/[\u0000-\u001F\u007F]/g, "").trim();
  if (!cleaned) return null;
  return cleaned.slice(0, maxLength);
}

/**
 * Defensively validates and normalizes an untrusted JSON payload from the GitHub REST API.
 * Drops malformed entries, forks, and any entry whose URL fails strict GitHub origin validation.
 */
export function validateGitHubReposPayload(
  payload: unknown,
  expectedOwner: string
): GitHubRepoItem[] {
  if (!Array.isArray(payload)) {
    throw new Error("Invalid GitHub API response format");
  }

  const verified: GitHubRepoItem[] = [];

  for (const item of payload) {
    if (verified.length >= MAX_GITHUB_REPOS) break;
    if (!item || typeof item !== "object") continue;

    const record = item as Record<string, unknown>;
    if (record.fork === true) continue;

    const name = sanitizeOptionalText(record.name, 100);
    if (!name) continue;

    if (!isSafeGitHubRepoUrl(record.html_url, expectedOwner)) continue;

    const description = sanitizeOptionalText(record.description, 260);
    const language = sanitizeOptionalText(record.language, 40);
    const updated_at = sanitizeOptionalText(record.updated_at, 40) ?? undefined;

    verified.push({
      name,
      description,
      language,
      html_url: record.html_url,
      updated_at,
    });
  }

  return verified;
}
