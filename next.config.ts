import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const BASE_STATIC_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), browsing-topics=(), payment=(), usb=()",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Embedder-Policy", value: "credentialless" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  images: {
    unoptimized: true,
  },
  ...(isGitHubPages
    ? {
        output: "export",
        basePath,
        trailingSlash: true,
      }
    : {
        async headers() {
          return [
            {
              source: "/Ahmed_Alawar_CV.pdf",
              headers: [
                ...BASE_STATIC_HEADERS,
                {
                  key: "Content-Security-Policy",
                  value: "default-src 'none'; frame-ancestors 'none'",
                },
              ],
            },
            {
              source: "/icon.svg",
              headers: [
                ...BASE_STATIC_HEADERS,
                {
                  key: "Content-Security-Policy",
                  value:
                    "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'",
                },
              ],
            },
            {
              source: "/_next/static/:path*",
              headers: BASE_STATIC_HEADERS,
            },
          ];
        },
      }),
};

export default nextConfig;
