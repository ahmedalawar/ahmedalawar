import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "AHMED.OS — Ahmed Alawar | DevOps Engineer & Cloud Infrastructure",
  description:
    "Engineering Beyond Code. Portfolio of Ahmed Alawar, DevOps Engineer & Cloud Infrastructure specialist in Cairo, Egypt. Building reliable systems, automating infrastructure, and securing cloud & network environments.",
  keywords: [
    "Ahmed Alawar",
    "AHMED.OS",
    "DevOps Engineer",
    "Cloud Infrastructure",
    "AWS Certified Cloud Practitioner",
    "Huawei Cloud HCCDA",
    "Linux",
    "Docker",
    "Nginx",
    "Cybersecurity",
    "Python",
    "Django",
    "Cairo Egypt",
  ],
  authors: [{ name: "Ahmed Alawar", url: "https://github.com/ahmedalawar" }],
  creator: "Ahmed Alawar",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "AHMED.OS — Engineering Beyond Code | Ahmed Alawar",
    description:
      "Building Reliable Systems. Automating Infrastructure. Engineering the Future. DevOps Engineer focused on Linux, Docker, AWS, Networking, and Security.",
    siteName: "AHMED.OS",
  },
  twitter: {
    card: "summary_large_image",
    title: "AHMED.OS — Ahmed Alawar | DevOps Engineer",
    description:
      "Building Reliable Systems. Automating Infrastructure. Engineering the Future.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#080D1A",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Reading request headers opts layout into dynamic per-request CSP nonce injection on Node.js hosts.
  // Skipped during static GitHub Pages export (GITHUB_PAGES=true).
  if (process.env.GITHUB_PAGES !== "true") {
    await headers();
  }

  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-obsidian text-cloud font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-electric focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-cloud"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
