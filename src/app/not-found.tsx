import React from "react";
import Link from "next/link";
import { Terminal, ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-obsidian px-4 text-cloud">
      <div className="w-full max-w-md rounded-card border border-borderCyber bg-midnight p-7 text-center shadow-arctic">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-borderCyber bg-obsidian text-ice">
          <Terminal className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="mt-4 font-mono text-xs uppercase tracking-widest text-ice">
          404 // Route Not Found
        </p>
        <h1 className="mt-2 font-heading text-2xl font-semibold text-cloud">
          Resource Unavailable
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-silver">
          The requested path does not exist on AHMED.OS.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-electric px-4 py-2.5 text-sm font-medium text-cloud transition-colors hover:bg-electric/90"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return to AHMED.OS
        </Link>
      </div>
    </main>
  );
}
