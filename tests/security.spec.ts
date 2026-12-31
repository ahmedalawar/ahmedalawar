import { test, expect } from "@playwright/test";

test.describe("AHMED.OS Automated Browser Security Suite", () => {
  test("1. Production security headers are enforced and no CSP violations occur", async ({
    page,
  }) => {
    const cspViolations: string[] = [];
    const pageErrors: string[] = [];

    page.on("pageerror", (err) => pageErrors.push(err.message));
    page.on("console", (msg) => {
      if (
        msg.type() === "error" &&
        msg.text().toLowerCase().includes("content security policy")
      ) {
        cspViolations.push(msg.text());
      }
    });

    const response = await page.goto("/", { waitUntil: "networkidle" });
    expect(response).not.toBeNull();
    expect(response!.status()).toBe(200);

    const headers = response!.headers();
    const csp = headers["content-security-policy"] ?? "";

    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("base-uri 'self'");
    expect(csp).toContain("'nonce-");
    expect(csp).not.toContain("'unsafe-eval'");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["permissions-policy"]).toContain("camera=()");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["x-powered-by"]).toBeUndefined();

    // HSTS must NOT be set over plain HTTP local origin
    expect(headers["strict-transport-security"]).toBeUndefined();

    expect(cspViolations).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("2. Reflected and DOM-based XSS via URL query and hash does not execute", async ({
    page,
  }) => {
    let dialogTriggered = false;
    page.on("dialog", async (dialog) => {
      dialogTriggered = true;
      await dialog.dismiss();
    });

    await page.goto(
      `/?q=${encodeURIComponent('<script>window.__xss=1;alert(1)</script>')}#<img src=x onerror="window.__xss=2">`,
      { waitUntil: "networkidle" }
    );

    const xssFlag = await page.evaluate(
      () => (window as unknown as Record<string, unknown>).__xss
    );
    expect(xssFlag).toBeUndefined();
    expect(dialogTriggered).toBe(false);
  });

  test("3. Interactive terminal blocks HTML/JS injection, shell metacharacters, prototype pollution keys, and oversized input", async ({
    page,
  }) => {
    let dialogTriggered = false;
    const pageErrors: string[] = [];
    page.on("dialog", async (dialog) => {
      dialogTriggered = true;
      await dialog.dismiss();
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("/", { waitUntil: "networkidle" });
    const input = page.locator("#terminal-input");
    const output = page.locator('[aria-label="Interactive portfolio terminal output"]');

    const maliciousPayloads = [
      '<script>window.__termXss=1;alert("xss")</script>',
      '<img src=x onerror="window.__termXss=2">',
      "; rm -rf / && cat /etc/passwd",
      "$(whoami) `id` | nc 127.0.0.1 4444",
      "javascript:alert(1)",
      "__proto__",
      "constructor",
      "toString",
      "A".repeat(400),
    ];

    for (const payload of maliciousPayloads) {
      await input.fill(payload);
      await input.press("Enter");
    }

    // Confirm no script execution, no injected <img>/<script> nodes inside terminal output
    const termXss = await page.evaluate(
      () => (window as unknown as Record<string, unknown>).__termXss
    );
    expect(termXss).toBeUndefined();
    expect(dialogTriggered).toBe(false);
    expect(pageErrors).toEqual([]);

    const injectedElements = await output.locator("script, img, iframe, svg").count();
    expect(injectedElements).toBe(0);

    // Verify allowlist rejection message rendered safely as plain text
    await expect(output).toContainText("Command not recognized:");
    // Verify valid allowlisted command still works cleanly
    await input.fill("whoami");
    await input.press("Enter");
    await expect(output).toContainText("Ahmed Alawar");
  });

  test("4. Command Palette handles malicious filter payloads safely without unsafe HTML rendering", async ({
    page,
  }) => {
    let dialogTriggered = false;
    page.on("dialog", async (dialog) => {
      dialogTriggered = true;
      await dialog.dismiss();
    });

    await page.goto("/", { waitUntil: "networkidle" });
    await page.keyboard.press("Control+k");

    const dialog = page.getByRole("dialog", { name: "AHMED.OS Command Palette" });
    await expect(dialog).toBeVisible();

    const search = dialog.getByRole("textbox");
    const xssPayload = '<svg onload="window.__paletteXss=1"><script>alert(1)</script>';
    await search.fill(xssPayload);

    await expect(dialog).toContainText(xssPayload);
    const injectedScripts = await dialog.locator("script").count();
    expect(injectedScripts).toBe(0);

    const flag = await page.evaluate(
      () => (window as unknown as Record<string, unknown>).__paletteXss
    );
    expect(flag).toBeUndefined();
    expect(dialogTriggered).toBe(false);

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("5. External links enforce safe URL schemes and rel='noopener noreferrer'", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    const linkAudit = await page.evaluate(() => {
      const anchors = Array.from(document.querySelectorAll("a[href]"));
      const violations: string[] = [];

      for (const a of anchors) {
        const href = (a.getAttribute("href") ?? "").trim();
        const lower = href.toLowerCase();

        if (
          lower.startsWith("javascript:") ||
          lower.startsWith("data:") ||
          lower.startsWith("vbscript:")
        ) {
          violations.push(`Unsafe scheme: ${href}`);
        }

        if (a.getAttribute("target") === "_blank") {
          const relTokens = (a.getAttribute("rel") ?? "")
            .toLowerCase()
            .split(/\s+/);
          if (!relTokens.includes("noopener") || !relTokens.includes("noreferrer")) {
            violations.push(`Missing noopener/noreferrer on ${href}`);
          }
        }
      }

      return { totalLinks: anchors.length, violations };
    });

    expect(linkAudit.totalLinks).toBeGreaterThan(10);
    expect(linkAudit.violations).toEqual([]);
  });

  test("6. GitHub API tampering (malicious javascript: URL & XSS payload) is rejected and escaped", async ({
    page,
  }) => {
    let dialogTriggered = false;
    page.on("dialog", async (dialog) => {
      dialogTriggered = true;
      await dialog.dismiss();
    });

    await page.route("https://api.github.com/users/*/repos*", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          {
            name: "evil-javascript-scheme",
            description: "Should be dropped entirely",
            language: "Python",
            html_url: "javascript:alert(1)",
            fork: false,
          },
          {
            name: "evil-off-origin-redirect",
            description: "Should be dropped because host is not github.com/ahmedalawar",
            language: "Python",
            html_url: "https://evil.example.com/phish",
            fork: false,
          },
          {
            name: '<img src=x onerror="window.__ghXss=1">safe-repo',
            description: "<script>window.__ghXss=2</script>Escaped text description",
            language: "Shell",
            html_url: "https://github.com/ahmedalawar/safe-repo",
            fork: false,
          },
        ]),
      });
    });

    await page.goto("/", { waitUntil: "networkidle" });
    const githubSection = page.locator("#github");

    // Malicious URLs must be dropped by validateGitHubReposPayload
    await expect(githubSection).not.toContainText("evil-javascript-scheme");
    await expect(githubSection).not.toContainText("evil-off-origin-redirect");

    // Valid repo URL with XSS-like text must render strictly as escaped text
    await expect(githubSection).toContainText("safe-repo");
    expect(await githubSection.locator("script, img").count()).toBe(0);

    const ghXss = await page.evaluate(
      () => (window as unknown as Record<string, unknown>).__ghXss
    );
    expect(ghXss).toBeUndefined();
    expect(dialogTriggered).toBe(false);
  });

  test("7. GitHub API rate-limit (HTTP 403) and malformed responses fall back gracefully without error leakage", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.route("https://api.github.com/users/*/repos*", async (route) => {
      await route.fulfill({
        status: 403,
        contentType: "application/json",
        body: JSON.stringify({ message: "API rate limit exceeded" }),
      });
    });

    await page.goto("/", { waitUntil: "networkidle" });
    const githubSection = page.locator("#github");
    await expect(githubSection).toContainText("GitHub API Rate-Limited");
    await expect(githubSection).toContainText("Icareer_Help_desk_IT");
    expect(pageErrors).toEqual([]);

    // Now simulate HTTP 500 + malformed non-JSON body on refresh
    await page.unroute("https://api.github.com/users/*/repos*");
    await page.route("https://api.github.com/users/*/repos*", async (route) => {
      await route.fulfill({
        status: 500,
        contentType: "text/plain",
        body: "<html>Internal Server Error at /srv/internal/stack.py</html>",
      });
    });

    await githubSection.getByRole("button", { name: /Refresh repositories/i }).click();
    await expect(githubSection).toContainText("Verified Snapshot");
    await expect(githubSection).not.toContainText("/srv/internal/stack.py");
    expect(pageErrors).toEqual([]);
  });

  test("8. Unknown route returns custom 404 without leaking stack traces or server paths", async ({
    page,
  }) => {
    const response = await page.goto(
      "/this-route-does-not-exist-probe?x=%3Cscript%3Ealert(1)%3C/script%3E",
      { waitUntil: "networkidle" }
    );
    expect(response).not.toBeNull();
    expect(response!.status()).toBe(404);

    const bodyText = await page.locator("body").innerText();
    expect(bodyText).toContain("404");
    expect(bodyText).toContain("Resource Unavailable");
    expect(bodyText).not.toMatch(/at\s+\w+\s+\(|node_modules|C:\\|\/Users\//i);
  });

  test("9. Static assets (/icon.svg, /Ahmed_Alawar_CV.pdf) and /favicon.ico 404 enforce hardened headers", async ({
    request,
  }) => {
    const iconRes = await request.get("/icon.svg");
    expect(iconRes.status()).toBe(200);
    expect(iconRes.headers()["x-content-type-options"]).toBe("nosniff");
    expect(iconRes.headers()["permissions-policy"]).toContain("camera=()");
    expect(iconRes.headers()["cross-origin-embedder-policy"]).toBe("credentialless");

    const pdfRes = await request.get("/Ahmed_Alawar_CV.pdf");
    expect(pdfRes.status()).toBe(200);
    expect(pdfRes.headers()["content-type"]).toContain("application/pdf");
    expect(pdfRes.headers()["x-content-type-options"]).toBe("nosniff");
    expect(pdfRes.headers()["content-security-policy"]).toContain("frame-ancestors 'none'");

    const favRes = await request.get("/favicon.ico");
    expect(favRes.headers()["content-security-policy"]).toContain("default-src 'self'");
    expect(favRes.headers()["x-content-type-options"]).toBe("nosniff");
  });
});
