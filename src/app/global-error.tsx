"use client";

import React from "react";

interface GlobalErrorProps {
  reset: () => void;
}

export default function GlobalError({ reset }: GlobalErrorProps) {
  return (
    <html lang="en" className="dark">
      <body className="flex min-h-screen items-center justify-center bg-obsidian px-4 font-sans text-cloud">
        <main className="w-full max-w-md rounded-card border border-borderCyber bg-midnight p-7 text-center">
          <h1 className="font-heading text-xl font-semibold text-cloud">
            Application Error
          </h1>
          <p className="mt-2 text-sm text-silver">
            AHMED.OS encountered an unexpected error. Please retry loading the page.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 rounded-xl bg-electric px-4 py-2.5 text-sm font-medium text-cloud hover:bg-electric/90"
          >
            Try Again
          </button>
        </main>
      </body>
    </html>
  );
}
