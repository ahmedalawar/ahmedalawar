"use client";

import React, { useState } from "react";
import {
  Cloud,
  Code2,
  Container,
  ExternalLink,
  Network,
  Server,
  Shield,
  CheckCircle2,
} from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory, type SkillItem } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

const ICON_MAP: Record<
  SkillCategory["icon"],
  React.ComponentType<{ className?: string }>
> = {
  server: Server,
  container: Container,
  cloud: Cloud,
  code: Code2,
  network: Network,
  shield: Shield,
};

export function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState<{
    categoryTitle: string;
    skill: SkillItem;
  }>({
    categoryTitle: SKILL_CATEGORIES[1].title,
    skill: SKILL_CATEGORIES[1].skills[0], // Docker default
  });

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-borderCyber/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="skills-heading"
          eyebrow="02 // Capabilities"
          title="Technical Skills"
          description="Evidence-backed skills organized by engineering domain. Select any technology to inspect the project, lab, or experience that demonstrates it."
        />

        {/* Selected skill evidence inspector */}
        <Reveal className="mb-8">
          <div
            className="rounded-card border border-electric/50 bg-midnight/90 p-5 sm:p-6 shadow-arctic"
            aria-live="polite"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-ice/40 bg-obsidian px-2.5 py-1 font-mono text-xs font-medium text-ice">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {selectedSkill.skill.name}
                </span>
                <span className="rounded-md border border-borderCyber bg-slateDeep px-2.5 py-1 font-mono text-[11px] text-silver">
                  {selectedSkill.categoryTitle}
                </span>
                <span className="rounded-md bg-electric/15 px-2.5 py-1 font-mono text-[11px] text-cloud">
                  {selectedSkill.skill.evidenceType}
                </span>
              </div>

              {selectedSkill.skill.repoUrl ? (
                <a
                  href={selectedSkill.skill.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-electric transition-colors hover:text-ice"
                >
                  Inspect on GitHub
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>

            <h3 className="mt-3 font-heading text-base font-semibold text-cloud sm:text-lg">
              {selectedSkill.skill.evidenceTitle}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-silver">
              {selectedSkill.skill.evidenceDetail}
            </p>
          </div>
        </Reveal>

        {/* 6 Interactive Category Cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.icon];
            return (
              <Reveal key={category.id} delay={idx * 0.05}>
                <div className="flex h-full flex-col rounded-card border border-borderCyber bg-slateDeep/65 p-6 transition-all duration-200 hover:border-electric/60 hover:shadow-arctic-hover">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-cloud">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-silver">
                        {category.summary}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-borderCyber bg-obsidian text-ice">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div
                    className="mt-5 flex flex-wrap gap-2"
                    role="group"
                    aria-label={`${category.title} skills`}
                  >
                    {category.skills.map((skill) => {
                      const isActive =
                        selectedSkill.skill.name === skill.name &&
                        selectedSkill.categoryTitle === category.title;
                      return (
                        <button
                          key={`${category.id}-${skill.name}`}
                          type="button"
                          onClick={() =>
                            setSelectedSkill({
                              categoryTitle: category.title,
                              skill,
                            })
                          }
                          aria-pressed={isActive}
                          className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-all ${
                            isActive
                              ? "border-ice bg-obsidian text-ice shadow-ice-subtle"
                              : "border-borderCyber bg-midnight/80 text-cloud hover:border-electric/75 hover:bg-obsidian/80"
                          }`}
                        >
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
