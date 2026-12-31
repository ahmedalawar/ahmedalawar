"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import { DEVOPS_JOURNEY, type JourneyStatus } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

type FilterOption = "All" | JourneyStatus;

const STATUS_STYLES: Record<
  JourneyStatus,
  {
    badge: string;
    dot: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  Completed: {
    badge: "border-ice/45 bg-obsidian text-ice",
    dot: "bg-ice",
    icon: CheckCircle2,
  },
  "In Progress": {
    badge: "border-electric/60 bg-obsidian text-electric",
    dot: "bg-electric",
    icon: Clock,
  },
  Planned: {
    badge: "border-borderCyber bg-obsidian text-silver",
    dot: "bg-silver/60",
    icon: Compass,
  },
};

export function JourneySection() {
  const [filter, setFilter] = useState<FilterOption>("All");

  const counts = {
    All: DEVOPS_JOURNEY.length,
    Completed: DEVOPS_JOURNEY.filter((i) => i.status === "Completed").length,
    "In Progress": DEVOPS_JOURNEY.filter((i) => i.status === "In Progress").length,
    Planned: DEVOPS_JOURNEY.filter((i) => i.status === "Planned").length,
  };

  const visibleItems =
    filter === "All"
      ? DEVOPS_JOURNEY
      : DEVOPS_JOURNEY.filter((item) => item.status === filter);

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="border-t border-borderCyber/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="journey-heading"
            eyebrow="06 // DevOps Roadmap"
            title="Building My DevOps Journey"
            description="A transparent, evidence-based roadmap tracking completed foundations, active engineering focus, and upcoming infrastructure milestones."
          />

          {/* Status filter pills */}
          <Reveal className="mb-10 flex flex-wrap gap-2">
            {(["All", "Completed", "In Progress", "Planned"] as FilterOption[]).map(
              (option) => {
                const isActive = filter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFilter(option)}
                    aria-pressed={isActive}
                    className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                      isActive
                        ? "border-ice bg-slateDeep text-cloud"
                        : "border-borderCyber bg-midnight/80 text-silver hover:border-electric/60 hover:text-cloud"
                    }`}
                  >
                    <span>{option}</span>
                    <span className="rounded bg-obsidian px-1.5 py-0.5 text-[10px] text-silver">
                      {counts[option]}
                    </span>
                  </button>
                );
              }
            )}
          </Reveal>
        </div>

        {/* Visual Roadmap Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => {
            const style = STATUS_STYLES[item.status];
            const StatusIcon = style.icon;

            return (
              <Reveal key={item.id} delay={idx * 0.05}>
                <article className="flex h-full flex-col justify-between rounded-card border border-borderCyber bg-slateDeep/60 p-6 transition-colors hover:border-electric/60 shadow-arctic">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-silver/80">
                        STAGE 0{DEVOPS_JOURNEY.findIndex((j) => j.id === item.id) + 1}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${style.badge}`}
                      >
                        <StatusIcon className="h-3 w-3" aria-hidden="true" />
                        {item.status}
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-lg font-semibold text-cloud">
                      {item.area}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-silver">
                      {item.focus}
                    </p>

                    <div className="mt-4 rounded-xl border border-borderCyber/80 bg-midnight/80 p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-ice">
                        Current Basis
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-silver">
                        {item.evidence}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 border-t border-borderCyber/70 pt-3.5">
                    <div className="flex items-start gap-2 text-xs text-silver">
                      <ArrowRight
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-electric"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-medium text-cloud">Next:</strong>{" "}
                        {item.nextMilestone}
                      </span>
                    </div>

                    {item.repoUrl ? (
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-electric transition-colors hover:text-ice"
                      >
                        View Related Repository
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : null}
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
