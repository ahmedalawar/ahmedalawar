import test from "node:test";
import assert from "node:assert/strict";
import {
  MAX_TERMINAL_INPUT_LENGTH,
  isSafeExternalUrl,
  isSafeGitHubRepoUrl,
  sanitizeTerminalInput,
  validateGitHubReposPayload,
} from "../src/lib/security.ts";

test("sanitizeTerminalInput strips control characters and enforces length bound", () => {
  assert.equal(sanitizeTerminalInput("  whoami\u0000\u0007\n  "), "whoami");
  const oversized = "a".repeat(500);
  assert.equal(sanitizeTerminalInput(oversized).length, MAX_TERMINAL_INPUT_LENGTH);
});

test("isSafeExternalUrl permits only valid HTTPS (and optional mailto) without credentials", () => {
  assert.equal(isSafeExternalUrl("https://github.com/ahmedalawar"), true);
  assert.equal(isSafeExternalUrl("http://github.com/ahmedalawar"), false);
  assert.equal(isSafeExternalUrl("javascript:alert(1)"), false);
  assert.equal(isSafeExternalUrl("data:text/html,<script>alert(1)</script>"), false);
  assert.equal(isSafeExternalUrl("vbscript:msgbox(1)"), false);
  assert.equal(isSafeExternalUrl("https://user:pass@github.com/ahmedalawar"), false);
  assert.equal(isSafeExternalUrl("mailto:ahmedalawar8@gmail.com"), false);
  assert.equal(
    isSafeExternalUrl("mailto:ahmedalawar8@gmail.com", { allowMailto: true }),
    true
  );
  assert.equal(isSafeExternalUrl(null), false);
});

test("isSafeGitHubRepoUrl rejects spoofed hosts, other owners, and unsafe schemes", () => {
  assert.equal(
    isSafeGitHubRepoUrl("https://github.com/ahmedalawar/ahmed-os", "ahmedalawar"),
    true
  );
  assert.equal(
    isSafeGitHubRepoUrl("https://github.com.evil.com/ahmedalawar/ahmed-os", "ahmedalawar"),
    false
  );
  assert.equal(
    isSafeGitHubRepoUrl("https://github.com/otheruser/ahmed-os", "ahmedalawar"),
    false
  );
  assert.equal(
    isSafeGitHubRepoUrl("https://github.com/ahmedalawar/", "ahmedalawar"),
    false
  );
  assert.equal(
    isSafeGitHubRepoUrl("javascript:alert(1)", "ahmedalawar"),
    false
  );
});

test("validateGitHubReposPayload filters forks, malicious URLs, and rejects non-arrays", () => {
  assert.throws(() => validateGitHubReposPayload({ error: "rate limited" }, "ahmedalawar"));

  const result = validateGitHubReposPayload(
    [
      null,
      "bad-entry",
      {
        name: "forked-repo",
        html_url: "https://github.com/ahmedalawar/forked-repo",
        fork: true,
      },
      {
        name: "xss-url",
        html_url: "javascript:alert(1)",
        fork: false,
      },
      {
        name: "off-origin",
        html_url: "https://evil.example.com/ahmedalawar/repo",
        fork: false,
      },
      {
        name: "ahmed-os\u0000",
        description: "  Portfolio\u0007 repo  ",
        language: "TypeScript",
        html_url: "https://github.com/ahmedalawar/ahmed-os",
        fork: false,
      },
    ],
    "ahmedalawar"
  );

  assert.equal(result.length, 1);
  assert.equal(result[0].name, "ahmed-os");
  assert.equal(result[0].description, "Portfolio repo");
  assert.equal(result[0].language, "TypeScript");
  assert.equal(result[0].html_url, "https://github.com/ahmedalawar/ahmed-os");
});
