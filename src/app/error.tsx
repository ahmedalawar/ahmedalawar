"use client";

import React from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

interface ErrorPageProps {
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-obsidian px-4 text-cloud">
      <div className="w-full max-w-md rounded-card border border-borderCyber bg-midnight p-7 text-center shadow-arctic">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-borderCyber bg-obsidian text-ice">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </div>
        <h1 className="mt-4 font-heading text-xl font-semibold text-cloud">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-silver">
          An unexpected display error occurred while rendering this view. No internal system details are exposed.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-electric px-4 py-2.5 text-sm font-medium text-cloud transition-colors hover:bg-electric/90"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reload View
        </button>
      </div>
    </main>
  );
}
