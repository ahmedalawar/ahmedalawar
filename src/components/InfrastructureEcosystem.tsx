"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Cpu, FolderGit2, Layers } from "lucide-react";
import { ECOSYSTEM_NODES, type EcosystemNode } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

const CENTER = { x: 500, y: 280 };

export function InfrastructureEcosystem() {
  const [selectedNode, setSelectedNode] = useState<EcosystemNode>(
    ECOSYSTEM_NODES[0]
  );
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="ecosystem"
      aria-labelledby="ecosystem-heading"
      className="border-t border-borderCyber/70 bg-midnight/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="ecosystem-heading"
          eyebrow="03 // Architecture Map"
          title="Infrastructure Ecosystem"
          description="An interactive topology of the core technologies connected under AHMED.OS. Select any node to inspect capabilities, labs, and verified repositories."
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* Interactive Network Diagram */}
          <Reveal className="min-w-0 lg:col-span-7">
            <div className="relative w-full overflow-hidden rounded-card border border-borderCyber bg-obsidian/90 p-4 sm:p-6 shadow-arctic">
              <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-silver">
                <span>TOPOLOGY // AHMED.OS CORE</span>
                <span className="text-ice">8 ACTIVE NODES</span>
              </div>

              {/* Desktop / Tablet Interactive SVG Topology */}
              <div className="relative hidden sm:block">
                <svg
                  viewBox="0 0 1000 560"
                  className="h-auto w-full select-none"
                  role="img"
                  aria-label="Interactive AHMED.OS Infrastructure Ecosystem Diagram"
                >
                  {/* Subtle concentric reference rings */}
                  <circle
                    cx={CENTER.x}
                    cy={CENTER.y}
                    r="135"
                    fill="none"
                    stroke="#243B5A"
                    strokeOpacity="0.45"
                    strokeDasharray="4 6"
                  />
                  <circle
                    cx={CENTER.x}
                    cy={CENTER.y}
                    r="240"
                    fill="none"
                    stroke="#243B5A"
                    strokeOpacity="0.3"
                  />

                  {/* Connection lines from AHMED.OS hub to each node */}
                  {ECOSYSTEM_NODES.map((node) => {
                    const isSelected = selectedNode.id === node.id;
                    return (
                      <g key={`edge-${node.id}`}>
                        <line
                          x1={CENTER.x}
                          y1={CENTER.y}
                          x2={node.x}
                          y2={node.y}
                          stroke={isSelected ? "#00D9FF" : "#243B5A"}
                          strokeWidth={isSelected ? 2 : 1.25}
                          strokeOpacity={isSelected ? 0.9 : 0.75}
                        />
                        {!prefersReducedMotion ? (
                          <motion.line
                            x1={CENTER.x}
                            y1={CENTER.y}
                            x2={node.x}
                            y2={node.y}
                            stroke={isSelected ? "#00D9FF" : "#367BFF"}
                            strokeWidth={isSelected ? 2 : 1.25}
                            strokeDasharray="6 14"
                            strokeOpacity={isSelected ? 0.95 : 0.45}
                            animate={{ strokeDashoffset: [40, 0] }}
                            transition={{
                              duration: isSelected ? 2.4 : 6,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          />
                        ) : null}
                      </g>
                    );
                  })}

                  {/* Central AHMED.OS Node */}
                  <g>
                    <circle
                      cx={CENTER.x}
                      cy={CENTER.y}
                      r="64"
                      fill="#101B32"
                      stroke="#367BFF"
                      strokeWidth="2"
                    />
                    <circle
                      cx={CENTER.x}
                      cy={CENTER.y}
                      r="56"
                      fill="#192842"
                      stroke="#00D9FF"
                      strokeOpacity="0.45"
                      strokeWidth="1"
                    />
                    <text
                      x={CENTER.x}
                      y={CENTER.y - 4}
                      textAnchor="middle"
                      fill="#EAF2FF"
                      fontSize="16"
                      fontWeight="700"
                      fontFamily="'Space Grotesk', sans-serif"
                    >
                      AHMED.OS
                    </text>
                    <text
                      x={CENTER.x}
                      y={CENTER.y + 15}
                      textAnchor="middle"
                      fill="#00D9FF"
                      fontSize="10"
                      fontFamily="'JetBrains Mono', monospace"
                    >
                      CORE HUB
                    </text>
                  </g>

                  {/* Interactive Technology Nodes */}
                  {ECOSYSTEM_NODES.map((node) => {
                    const isSelected = selectedNode.id === node.id;
                    return (
                      <g
                        key={node.id}
                        transform={`translate(${node.x}, ${node.y})`}
                        onClick={() => setSelectedNode(node)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedNode(node);
                          }
                        }}
                        role="button"
                        tabIndex={0}
                        aria-pressed={isSelected}
                        aria-label={`Inspect ${node.label} node`}
                        className="cursor-pointer outline-none"
                      >
                        <rect
                          x="-92"
                          y="-29"
                          width="184"
                          height="58"
                          rx="12"
                          fill={isSelected ? "#192842" : "#101B32"}
                          stroke={isSelected ? "#00D9FF" : "#243B5A"}
                          strokeWidth={isSelected ? 1.8 : 1.2}
                        />
                        <circle
                          cx="-74"
                          cy="0"
                          r="4"
                          fill={isSelected ? "#00D9FF" : "#367BFF"}
                        />
                        <text
                          x="-60"
                          y="-3"
                          fill="#EAF2FF"
                          fontSize="13.5"
                          fontWeight="600"
                          fontFamily="'Space Grotesk', sans-serif"
                        >
                          {node.label}
                        </text>
                        <text
                          x="-60"
                          y="14"
                          fill="#9AAAC3"
                          fontSize="9"
                          fontFamily="'JetBrains Mono', monospace"
                        >
                          {node.shortTag}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Mobile accessible node selector */}
              <div className="sm:hidden">
                <div className="mb-4 flex items-center justify-center rounded-xl border border-electric/50 bg-slateDeep/70 py-3">
                  <Cpu className="mr-2 h-4 w-4 text-ice" aria-hidden="true" />
                  <span className="font-heading text-sm font-semibold text-cloud">
                    AHMED.OS Core Hub
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {ECOSYSTEM_NODES.map((node) => {
                    const isSelected = selectedNode.id === node.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedNode(node)}
                        aria-pressed={isSelected}
                        className={`min-w-0 rounded-xl border px-2.5 py-2.5 text-left transition-colors ${
                          isSelected
                            ? "border-ice bg-slateDeep text-cloud"
                            : "border-borderCyber bg-midnight text-silver"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-1.5">
                          <span
                            className={`h-2 w-2 shrink-0 rounded-full ${
                              isSelected ? "bg-ice" : "bg-electric"
                            }`}
                            aria-hidden="true"
                          />
                          <span className="truncate font-heading text-xs font-semibold text-cloud sm:text-sm">
                            {node.label}
                          </span>
                        </div>
                        <p className="mt-1 truncate font-mono text-[10px] text-silver">
                          {node.shortTag}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Node Details Panel */}
          <Reveal delay={0.08} className="min-w-0 lg:col-span-5">
            <div
              className="flex h-full w-full flex-col justify-between overflow-hidden rounded-card border border-borderCyber bg-slateDeep/70 p-5 sm:p-7 shadow-arctic"
              aria-live="polite"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md border border-ice/40 bg-obsidian px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-ice">
                    Node Inspector
                  </span>
                  <span className="font-mono text-xs text-silver">
                    {selectedNode.category}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-2xl font-bold text-cloud">
                  {selectedNode.label}
                </h3>
                <p className="mt-1 font-mono text-xs text-ice/90">
                  {selectedNode.shortTag}
                </p>

                <div className="mt-6 space-y-5">
                  <div>
                    <div className="mb-1.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-silver">
                      <Layers className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
                      Hands-On Knowledge
                    </div>
                    <p className="text-sm leading-relaxed text-cloud/90">
                      {selectedNode.knowledge}
                    </p>
                  </div>

                  <div className="rounded-xl border border-borderCyber bg-midnight/85 p-4">
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-ice">
                        Applied Project / Lab
                      </span>
                      <span className="rounded bg-slateDeep px-2 py-0.5 font-mono text-[10px] text-silver">
                        {selectedNode.evidenceKind}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-silver">
                      {selectedNode.projectOrLab}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-borderCyber/80 pt-5">
                {selectedNode.repoUrl ? (
                  <a
                    href={selectedNode.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-between rounded-xl border border-borderCyber bg-obsidian px-4 py-3 text-sm font-medium text-cloud transition-colors hover:border-electric"
                  >
                    <span className="inline-flex items-center gap-2 truncate">
                      <FolderGit2 className="h-4 w-4 shrink-0 text-ice" aria-hidden="true" />
                      <span className="truncate font-mono text-xs">
                        ahmedalawar/{selectedNode.repoName}
                      </span>
                    </span>
                    <ExternalLink className="h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
                  </a>
                ) : (
                  <p className="font-mono text-xs text-silver">
                    Demonstrated via verified CV project, coursework, or certification (no public standalone repo).
                  </p>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
