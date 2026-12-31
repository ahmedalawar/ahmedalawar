"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronDown,
  ExternalLink,
  FolderGit2,
  ShieldAlert,
  Check,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

function ProjectArchitectureSchematic({
  kind,
}: {
  kind: ProjectItem["architectureKind"];
}) {
  if (kind === "dual-branch") {
    return (
      <div className="rounded-xl border border-borderCyber bg-obsidian/90 p-4">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-ice">
          Verified Topology Overview (CV Scope)
        </p>
        <div className="grid grid-cols-1 items-center gap-2 text-center font-mono text-[11px] sm:grid-cols-5">
          <div className="rounded-lg border border-borderCyber bg-slateDeep/70 px-2.5 py-2.5">
            <div className="font-semibold text-cloud">Branch A</div>
            <div className="mt-0.5 text-[10px] text-silver">L2/L3 Switch · VLANs</div>
          </div>
          <div className="rounded-lg border border-electric/50 bg-midnight px-2.5 py-2.5">
            <div className="font-semibold text-cloud">Firewall + IPS</div>
            <div className="mt-0.5 text-[10px] text-silver">Cisco Router · ACLs</div>
          </div>
          <div className="rounded-lg border border-ice/50 bg-obsidian px-2.5 py-2.5">
            <div className="font-semibold text-ice">Site-to-Site VPN</div>
            <div className="mt-0.5 text-[10px] text-silver">Encrypted Tunnel</div>
          </div>
          <div className="rounded-lg border border-electric/50 bg-midnight px-2.5 py-2.5">
            <div className="font-semibold text-cloud">Firewall + IPS</div>
            <div className="mt-0.5 text-[10px] text-silver">Cisco Router · ACLs</div>
          </div>
          <div className="rounded-lg border border-borderCyber bg-slateDeep/70 px-2.5 py-2.5">
            <div className="font-semibold text-cloud">Branch B</div>
            <div className="mt-0.5 text-[10px] text-silver">L2/L3 Switch · VLANs</div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "helpdesk-api") {
    return (
      <div className="rounded-xl border border-borderCyber bg-obsidian/90 p-4">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-ice">
          Verified Service &amp; RBAC Flow
        </p>
        <div className="grid grid-cols-1 items-center gap-2 text-center font-mono text-[11px] sm:grid-cols-4">
          <div className="rounded-lg border border-borderCyber bg-slateDeep/70 px-2.5 py-2.5">
            <div className="font-semibold text-cloud">RBAC Roles</div>
            <div className="mt-0.5 text-[10px] text-silver">Employee · Staff · Manager</div>
          </div>
          <div className="rounded-lg border border-electric/50 bg-midnight px-2.5 py-2.5">
            <div className="font-semibold text-cloud">Nginx</div>
            <div className="mt-0.5 text-[10px] text-silver">Reverse Proxy Routing</div>
          </div>
          <div className="rounded-lg border border-ice/50 bg-obsidian px-2.5 py-2.5">
            <div className="font-semibold text-ice">Docker · Django</div>
            <div className="mt-0.5 text-[10px] text-silver">REST API · State Machine</div>
          </div>
          <div className="rounded-lg border border-borderCyber bg-slateDeep/70 px-2.5 py-2.5">
            <div className="font-semibold text-cloud">SQL + AuditLog</div>
            <div className="mt-0.5 text-[10px] text-silver">48h SLA · Immutable Logs</div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "fitmeal-ai") {
    return (
      <div className="rounded-xl border border-borderCyber bg-obsidian/90 p-4">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-ice">
          Cloud AI Application Flow
        </p>
        <div className="grid grid-cols-1 items-center gap-2 text-center font-mono text-[11px] sm:grid-cols-3">
          <div className="rounded-lg border border-borderCyber bg-slateDeep/70 px-3 py-2.5">
            <div className="font-semibold text-cloud">Dynamic User Inputs</div>
            <div className="mt-0.5 text-[10px] text-silver">Goals &amp; Preferences</div>
          </div>
          <div className="rounded-lg border border-ice/50 bg-midnight px-3 py-2.5">
            <div className="font-semibold text-ice">AWS PartyRock</div>
            <div className="mt-0.5 text-[10px] text-silver">Cloud Generative AI APIs</div>
          </div>
          <div className="rounded-lg border border-borderCyber bg-slateDeep/70 px-3 py-2.5">
            <div className="font-semibold text-cloud">Automated Output</div>
            <div className="mt-0.5 text-[10px] text-silver">Nutrition &amp; Workout Plans</div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "devops-labs") {
    return (
      <div className="rounded-xl border border-borderCyber bg-obsidian/90 p-4">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-ice">
          Verified Repository Modules
        </p>
        <div className="flex flex-wrap gap-1.5 font-mono text-[10px] text-silver">
          {[
            "0x00-shell_basics",
            "0x01-shell_permissions",
            "0x02-shell_redirections",
            "0x07-networking_basics",
            "0x09-web_infrastructure_design",
            "0x0A-configuration_management",
            "0x0B-ssh",
            "0x0C-web_server",
            "0x0D-web_stack_debugging_0",
            "0x17-web_stack_debugging_3",
          ].map((mod) => (
            <span
              key={mod}
              className="rounded border border-borderCyber bg-midnight px-2 py-1 text-cloud/85"
            >
              {mod}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return null;
}

export function ProjectsSection() {
  const [expandedId, setExpandedId] = useState<string | null>(PROJECTS[0].id);
  const prefersReducedMotion = useReducedMotion();

  const toggleProject = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-borderCyber/70 bg-midnight/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="projects-heading"
          eyebrow="05 // Engineering Work"
          title="Featured Projects"
          description="Verified graduation, independent software, cloud, and system engineering work—clearly distinguishing project scope and public code."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => {
            const isExpanded = expandedId === project.id;
            return (
              <Reveal key={project.id} delay={idx * 0.06}>
                <article className="flex h-full flex-col overflow-hidden rounded-card border border-borderCyber bg-slateDeep/65 transition-all duration-200 hover:border-electric/65 hover:shadow-arctic-hover">
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md border border-ice/35 bg-obsidian px-2.5 py-1 font-mono text-[11px] text-ice">
                        {project.badge}
                      </span>
                      <span className="font-mono text-[11px] text-silver">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-heading text-xl font-semibold text-cloud">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-electric">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-silver">
                      {project.description}
                    </p>

                    {/* Stack badges */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-borderCyber bg-midnight/90 px-2.5 py-1 font-mono text-[11px] text-cloud/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action row */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-borderCyber/75 pt-4">
                      <button
                        type="button"
                        onClick={() => toggleProject(project.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-cloud transition-colors hover:text-ice"
                      >
                        <span>
                          {isExpanded ? "Hide Architecture & Details" : "Inspect Architecture & Details"}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 text-ice transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-electric transition-colors hover:text-ice"
                        >
                          <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{project.githubLabel ?? "Repository"}</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="font-mono text-[11px] text-silver/80">
                          Documented in CV
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Expandable technical implementation details */}
                  <AnimatePresence initial={false}>
                    {isExpanded ? (
                      <motion.div
                        key="details"
                        initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden border-t border-borderCyber/80 bg-midnight/80"
                      >
                        <div className="space-y-4 p-6">
                          {project.architectureKind ? (
                            <ProjectArchitectureSchematic kind={project.architectureKind} />
                          ) : null}

                          <div>
                            <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-silver">
                              Key Implementation Details
                            </h4>
                            <ul className="space-y-2 text-xs leading-relaxed text-silver sm:text-sm">
                              {project.implementationDetails.map((detail, dIdx) => (
                                <li key={dIdx} className="flex items-start gap-2.5">
                                  <Check
                                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ice"
                                    aria-hidden="true"
                                  />
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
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

        {/* Distinct callout for Practical Cybersecurity Labs (separated clearly from software projects) */}
        <Reveal delay={0.12} className="mt-8">
          <div className="rounded-card border border-borderCyber bg-obsidian/80 p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-borderCyber bg-slateDeep text-ice">
                  <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-heading text-base font-semibold text-cloud sm:text-lg">
                      Practical Cybersecurity &amp; Penetration Testing Labs
                    </h3>
                    <span className="rounded border border-borderCyber bg-midnight px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ice">
                      Hands-On Security Labs
                    </span>
                  </div>
                  <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-silver">
                    Actively solving offensive and defensive CTF challenges and virtual machines across{" "}
                    <span className="text-cloud">TryHackMe</span>,{" "}
                    <span className="text-cloud">Hack The Box (HTB)</span>, and{" "}
                    <span className="text-cloud">Root-Me</span> using Kali Linux—covering network enumeration, OWASP Top 10 flaws (SQLi, XSS, broken authentication, IDOR), traffic inspection (TCP/IP, DNS, HTTP/S, SSH, SMB), privilege escalation, and Linux/Windows permission auditing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
