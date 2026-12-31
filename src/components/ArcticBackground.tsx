"use client";

import React from "react";

export function ArcticBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-obsidian"
      aria-hidden="true"
    >
      {/* Faint technical grid */}
      <div className="arctic-grid absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,#000_55%,transparent_100%)]" />

      {/* Subtle slow-drifting deep blue radial light */}
      <div
        className="animate-arctic-drift absolute -top-48 left-[-10%] h-[580px] w-[720px] rounded-full opacity-[0.14] blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(54,123,255,0.65) 0%, rgba(16,27,50,0) 70%)",
        }}
      />

      {/* Subtle slow-drifting ice cyan accent light */}
      <div
        className="animate-arctic-drift-reverse absolute top-[28%] right-[-12%] h-[520px] w-[620px] rounded-full opacity-[0.09] blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(0,217,255,0.55) 0%, rgba(8,13,26,0) 70%)",
        }}
      />

      {/* Deep bottom balance light */}
      <div
        className="absolute bottom-[-180px] left-[25%] h-[420px] w-[680px] rounded-full opacity-[0.1] blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(54,123,255,0.45) 0%, rgba(8,13,26,0) 72%)",
        }}
      />
    </div>
  );
}
