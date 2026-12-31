"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Briefcase, Calendar, ChevronDown, MapPin } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function ExperienceSection() {
  const [expandedIds, setExpandedIds] = useState<string[]>([
    EXPERIENCES[0].id,
    EXPERIENCES[1].id,
  ]);
  const prefersReducedMotion = useReducedMotion();

  const toggle = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-borderCyber/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="experience-heading"
          eyebrow="04 // Career Timeline"
          title="Professional Experience"
          description="Real-world backend engineering, Linux deployment, automation, and live cybersecurity & networking instruction."
        />

        <div className="relative space-y-6 before:absolute before:left-4 before:top-4 before:bottom-4 before:hidden before:w-px before:bg-borderCyber md:before:block">
          {EXPERIENCES.map((exp, idx) => {
            const isExpanded = expandedIds.includes(exp.id);
            return (
              <Reveal key={exp.id} delay={idx * 0.08} className="relative md:pl-12">
                {/* Timeline indicator node */}
                <span
                  className="absolute left-[11px] top-7 hidden h-2.5 w-2.5 rounded-full border-2 border-obsidian bg-ice md:block"
                  aria-hidden="true"
                />

                <article className="overflow-hidden rounded-card border border-borderCyber bg-slateDeep/65 transition-colors hover:border-electric/60 shadow-arctic">
                  <button
                    type="button"
                    onClick={() => toggle(exp.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-start justify-between gap-4 p-6 text-left sm:p-7"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-ice/35 bg-obsidian px-2.5 py-1 font-mono text-[11px] text-ice">
                          <Calendar className="h-3 w-3" aria-hidden="true" />
                          {exp.period}
                        </span>
                        <span className="rounded-md border border-borderCyber bg-midnight px-2.5 py-1 font-mono text-[11px] text-silver">
                          {exp.type}
                        </span>
                      </div>

                      <h3 className="font-heading text-xl font-semibold text-cloud sm:text-2xl">
                        {exp.role}
                      </h3>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-silver">
                        <span className="inline-flex items-center gap-1.5 font-medium text-cloud/90">
                          <Briefcase className="h-4 w-4 text-electric" aria-hidden="true" />
                          {exp.organization}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-silver" aria-hidden="true" />
                          {exp.location}
                        </span>
                      </div>

                      <p className="pt-1 text-sm leading-relaxed text-silver">
                        {exp.summary}
                      </p>
                    </div>

                    <span
                      className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-borderCyber bg-obsidian text-silver transition-transform duration-200 ${
                        isExpanded ? "rotate-180 border-electric/60 text-ice" : ""
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded ? (
                      <motion.div
                        key="content"
                        initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-borderCyber/80 bg-midnight/65 px-6 py-5 sm:px-7 sm:py-6">
                          <ul className="space-y-3 text-sm leading-relaxed text-silver">
                            {exp.highlights.map((bullet, bIdx) => (
                              <li key={bIdx} className="flex items-start gap-3">
                                <span
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ice"
                                  aria-hidden="true"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-5 flex flex-wrap gap-2">
                            {exp.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-borderCyber bg-obsidian/80 px-2.5 py-1 font-mono text-[11px] text-cloud/90"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
