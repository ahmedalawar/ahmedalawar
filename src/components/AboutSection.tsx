"use client";

import React from "react";
import { GraduationCap, Globe, Layers, Shield } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-borderCyber/70 bg-midnight/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="about-heading"
          eyebrow="01 // Profile"
          title="About Me"
          description="Combining electronics & networking fundamentals, backend engineering, and cybersecurity practice into dependable DevOps workflows."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative introduction */}
          <Reveal className="lg:col-span-7 space-y-5">
            <div className="rounded-card border border-borderCyber bg-slateDeep/60 p-6 sm:p-8 shadow-arctic">
              <div className="space-y-4 text-sm leading-relaxed text-silver sm:text-base">
                {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Languages & Education metadata strip */}
              <div className="mt-7 grid gap-4 border-t border-borderCyber/80 pt-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-borderCyber bg-obsidian text-ice">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ice">
                      Education
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-cloud">
                      {PROFILE.education.institution}
                    </p>
                    <p className="text-xs text-silver">
                      B.Sc. Communication &amp; Electronics Engineering ({PROFILE.education.period})
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-borderCyber bg-obsidian text-ice">
                    <Globe className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ice">
                      Languages
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-cloud">
                      Bilingual Technical Communicator
                    </p>
                    <p className="text-xs text-silver">
                      {PROFILE.languages.join(" · ")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Four structured engineering pillars */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {PROFILE.aboutPillars.map((pillar, idx) => (
              <Reveal key={pillar.label} delay={idx * 0.06}>
                <div className="group rounded-card border border-borderCyber bg-slateDeep/55 p-5 transition-colors hover:border-electric/65">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-ice">
                      {pillar.label}
                    </span>
                    {idx % 2 === 0 ? (
                      <Layers
                        className="h-4 w-4 text-silver/70 transition-colors group-hover:text-electric"
                        aria-hidden="true"
                      />
                    ) : (
                      <Shield
                        className="h-4 w-4 text-silver/70 transition-colors group-hover:text-electric"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="mt-1.5 font-heading text-base font-semibold text-cloud">
                    {pillar.value}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-silver">
                    {pillar.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
