"use client";

import React from "react";
import { Award, Cloud, Cpu, Server, Sparkles } from "lucide-react";
import { CERTIFICATIONS, type CertificationItem } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

function getCertIcon(category: CertificationItem["category"]) {
  switch (category) {
    case "Cloud":
      return Cloud;
    case "Infrastructure":
      return Server;
    case "AI & Engineering":
      return Cpu;
    default:
      return Sparkles;
  }
}

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-t border-borderCyber/70 bg-midnight/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="certifications-heading"
          eyebrow="07 // Credentials"
          title="Certifications & Training"
          description="Verified cloud certifications, web infrastructure training, and technical career programs documented in my CV."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => {
            const Icon = getCertIcon(cert.category);
            return (
              <Reveal key={cert.id} delay={idx * 0.05}>
                <article className="flex h-full flex-col justify-between rounded-card border border-borderCyber bg-slateDeep/65 p-6 transition-all duration-200 hover:border-electric/65 hover:shadow-arctic-hover">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-borderCyber bg-obsidian text-ice">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="rounded-md border border-borderCyber bg-obsidian px-2.5 py-1 font-mono text-[11px] text-silver">
                        {cert.date}
                      </span>
                    </div>

                    <h3 className="mt-4 font-heading text-base font-semibold leading-snug text-cloud sm:text-lg">
                      {cert.title}
                    </h3>

                    <p className="mt-1 font-mono text-xs text-electric">
                      {cert.issuer}
                    </p>

                    <p className="mt-3 text-xs leading-relaxed text-silver sm:text-sm">
                      {cert.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-borderCyber/70 pt-3.5 font-mono text-[11px]">
                    <span className="inline-flex items-center gap-1.5 text-silver">
                      <Award className="h-3.5 w-3.5 text-ice" aria-hidden="true" />
                      {cert.category}
                    </span>

                    {cert.credentialId ? (
                      <span className="rounded border border-ice/35 bg-obsidian px-2 py-0.5 text-[10px] text-ice">
                        ID: {cert.credentialId}
                      </span>
                    ) : (
                      <span className="text-silver/75">Verified in CV</span>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
