"use client";

import React from "react";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
  Cloud,
  Server,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";
import { InteractiveTerminal } from "./InteractiveTerminal";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-4rem)] items-center pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Clear 5-second recruiter positioning */}
          <div className="lg:col-span-7">
            <Reveal delay={0.02}>
              <div className="mb-5 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-borderCyber bg-midnight/90 px-3.5 py-1.5">
                <span
                  className="h-2 w-2 rounded-full bg-ice animate-pulse-subtle"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs tracking-wide text-cloud">
                  {PROFILE.brand}
                </span>
                <span className="text-borderCyber" aria-hidden="true">
                  /
                </span>
                <span className="font-mono text-xs text-silver">
                  {PROFILE.brandSub}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.2em]">
                <span className="font-semibold text-cloud">AHMED ALAWAR</span>
                <span className="text-borderCyber" aria-hidden="true">
                  •
                </span>
                <span className="text-ice">DEVOPS ENGINEER</span>
              </div>

              <h1 className="font-heading text-4xl font-bold leading-[1.08] tracking-tight text-cloud sm:text-5xl lg:text-[3.5rem]">
                {PROFILE.heroHeadline}
              </h1>

              <p className="mt-4 font-mono text-xs tracking-wide text-ice/90 sm:text-sm">
                {PROFILE.tagline}
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-silver sm:text-lg">
                {PROFILE.heroDescription}
              </p>
            </Reveal>

            {/* Primary actions */}
            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-electric px-5 py-3 text-sm font-medium text-cloud transition-colors hover:bg-electric/90 focus-visible:ring-2 focus-visible:ring-ice"
                >
                  Explore My Work
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.resumePath}
                  download="Ahmed_Alawar_CV.pdf"
                  className="inline-flex items-center gap-2 rounded-xl border border-borderCyber bg-slateDeep px-5 py-3 text-sm font-medium text-cloud transition-colors hover:border-electric/75 hover:bg-slateDeep/80"
                >
                  <Download className="h-4 w-4 text-ice" aria-hidden="true" />
                  Download Resume
                </a>
              </div>
            </Reveal>

            {/* Secondary links */}
            <Reveal delay={0.22}>
              <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-silver">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-cloud"
                >
                  <Linkedin className="h-4 w-4 text-electric" aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-cloud"
                >
                  <Github className="h-4 w-4 text-electric" aria-hidden="true" />
                  GitHub
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-cloud"
                >
                  <Mail className="h-4 w-4 text-electric" aria-hidden="true" />
                  Contact
                </a>
                <span className="inline-flex items-center gap-1.5 text-silver/85">
                  <MapPin className="h-4 w-4 text-ice" aria-hidden="true" />
                  {PROFILE.location}
                </span>
              </div>
            </Reveal>

            {/* Compact verified engineering credentials bar */}
            <Reveal delay={0.26}>
              <div className="mt-9 grid grid-cols-1 gap-3 border-t border-borderCyber/70 pt-6 sm:grid-cols-3">
                <div className="flex items-start gap-2.5">
                  <Cloud className="mt-0.5 h-4 w-4 shrink-0 text-ice" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-cloud">Cloud Certified</p>
                    <p className="text-xs text-silver">AWS CCP &amp; Huawei HCCDA</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Server className="mt-0.5 h-4 w-4 shrink-0 text-ice" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-cloud">Systems &amp; Containers</p>
                    <p className="text-xs text-silver">Linux, Docker, Nginx, Python</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ice" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-cloud">Security-First</p>
                    <p className="text-xs text-silver">IAM, OWASP Top 10, VPN/IPS</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right column: Interactive AHMED.OS Portfolio Terminal */}
          <div className="lg:col-span-5">
            <Reveal delay={0.14}>
              <InteractiveTerminal />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
