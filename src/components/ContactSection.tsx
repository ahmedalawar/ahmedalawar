"use client";

import React, { useState } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API unavailable
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-borderCyber/70 bg-midnight/65 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="contact-heading"
          eyebrow="09 // Connect"
          title="Contact"
          description="Have an opportunity or an interesting engineering challenge? Let's connect."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Primary CTA Card */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-card border border-borderCyber bg-slateDeep/70 p-6 sm:p-8 shadow-arctic">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-ice/40 bg-obsidian px-3 py-1 font-mono text-xs text-ice">
                  <span className="h-1.5 w-1.5 rounded-full bg-ice" aria-hidden="true" />
                  Open to DevOps &amp; Cloud Opportunities
                </div>

                <h3 className="mt-4 font-heading text-2xl font-semibold text-cloud">
                  Let&apos;s build reliable systems together.
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-silver">
                  Whether you are hiring for a Junior DevOps, Cloud Infrastructure, Linux Systems, or Security-minded Backend role—or want to discuss an infrastructure challenge—feel free to reach out directly.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-electric px-4 py-2.5 text-sm font-medium text-cloud transition-colors hover:bg-electric/90"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Send Email
                </a>
                <a
                  href={PROFILE.resumePath}
                  download="Ahmed_Alawar_CV.pdf"
                  className="inline-flex items-center gap-2 rounded-xl border border-borderCyber bg-obsidian px-4 py-2.5 text-sm font-medium text-cloud transition-colors hover:border-electric"
                >
                  <Download className="h-4 w-4 text-ice" aria-hidden="true" />
                  Download CV
                </a>
              </div>
            </div>
          </Reveal>

          {/* Direct channels grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {/* Email */}
            <Reveal delay={0.05}>
              <div className="flex h-full flex-col justify-between rounded-card border border-borderCyber bg-slateDeep/60 p-5 transition-colors hover:border-electric/65">
                <div className="flex items-start justify-between gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-borderCyber bg-obsidian text-ice">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 rounded-md border border-borderCyber bg-obsidian px-2.5 py-1 font-mono text-[11px] text-silver transition-colors hover:border-ice/60 hover:text-cloud"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-ice" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <div className="mt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-silver">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-1 block break-all font-mono text-sm font-medium text-cloud transition-colors hover:text-ice"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
            </Reveal>

            {/* LinkedIn */}
            <Reveal delay={0.1}>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between rounded-card border border-borderCyber bg-slateDeep/60 p-5 transition-colors hover:border-electric/65"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-borderCyber bg-obsidian text-ice">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <ExternalLink
                    className="h-4 w-4 text-silver transition-colors group-hover:text-electric"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-silver">
                    LinkedIn
                  </p>
                  <p className="mt-1 font-mono text-sm font-medium text-cloud group-hover:text-ice transition-colors">
                    linkedin.com/in/ahmedalawar
                  </p>
                </div>
              </a>
            </Reveal>

            {/* GitHub */}
            <Reveal delay={0.15}>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between rounded-card border border-borderCyber bg-slateDeep/60 p-5 transition-colors hover:border-electric/65"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-borderCyber bg-obsidian text-ice">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <ExternalLink
                    className="h-4 w-4 text-silver transition-colors group-hover:text-electric"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-silver">
                    GitHub
                  </p>
                  <p className="mt-1 font-mono text-sm font-medium text-cloud group-hover:text-ice transition-colors">
                    github.com/ahmedalawar
                  </p>
                </div>
              </a>
            </Reveal>

            {/* Location */}
            <Reveal delay={0.2}>
              <div className="flex h-full flex-col justify-between rounded-card border border-borderCyber bg-slateDeep/60 p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-borderCyber bg-obsidian text-ice">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="mt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-silver">
                    Location
                  </p>
                  <p className="mt-1 font-heading text-base font-semibold text-cloud">
                    {PROFILE.location}
                  </p>
                  <p className="mt-0.5 text-xs text-silver">
                    Available for on-site, hybrid, and remote collaboration
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-borderCyber/80 pt-8 text-xs text-silver sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-borderCyber bg-obsidian text-ice">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="font-heading font-semibold text-cloud">
              {PROFILE.brand}
            </span>
            <span className="text-borderCyber" aria-hidden="true">
              —
            </span>
            <span>{PROFILE.brandSub}</span>
          </div>

          <p className="font-mono text-[11px] text-silver/85">
            © {new Date().getFullYear()} {PROFILE.name} · Built with Next.js, TypeScript &amp; Arctic Cyber Design
          </p>
        </footer>
      </div>
    </section>
  );
}
