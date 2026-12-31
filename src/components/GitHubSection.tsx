"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Code2,
  ExternalLink,
  FolderGit2,
  Github,
  RefreshCw,
} from "lucide-react";
import {
  FALLBACK_GITHUB_REPOS,
  PROFILE,
  type GitHubRepoItem,
} from "@/data/portfolio";
import { validateGitHubReposPayload } from "@/lib/security";
import { Reveal, SectionHeading } from "./MotionPrimitives";

const LANGUAGE_DOT: Record<string, string> = {
  Python: "bg-electric",
  Shell: "bg-ice",
  C: "bg-silver",
  TypeScript: "bg-electric",
  JavaScript: "bg-amber-300",
};

export function GitHubSection() {
  const [repos, setRepos] = useState<GitHubRepoItem[]>(FALLBACK_GITHUB_REPOS);
  const [sourceState, setSourceState] = useState<
    "syncing" | "live" | "rate-limited" | "fallback"
  >("syncing");
  const [selectedLang, setSelectedLang] = useState<string>("All");

  const fetchRepos = async () => {
    setSourceState("syncing");
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    try {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(PROFILE.githubUsername)}/repos?sort=updated&per_page=100`,
        {
          headers: {
            Accept: "application/vnd.github+json",
          },
          signal: controller.signal,
          referrerPolicy: "no-referrer",
        }
      );

      if (response.status === 403 || response.status === 429) {
        setRepos(FALLBACK_GITHUB_REPOS);
        setSourceState("rate-limited");
        return;
      }

      if (!response.ok) {
        setRepos(FALLBACK_GITHUB_REPOS);
        setSourceState("fallback");
        return;
      }

      const rawData: unknown = await response.json();
      const verified = validateGitHubReposPayload(
        rawData,
        PROFILE.githubUsername
      );

      if (verified.length > 0) {
        setRepos(verified);
        setSourceState("live");
      } else {
        setRepos(FALLBACK_GITHUB_REPOS);
        setSourceState("fallback");
      }
    } catch {
      setRepos(FALLBACK_GITHUB_REPOS);
      setSourceState("fallback");
    } finally {
      clearTimeout(timeoutId);
    }
  };

  useEffect(() => {
    fetchRepos();
  }, []);

  const languages = useMemo(() => {
    const set = new Set<string>();
    repos.forEach((r) => {
      if (r.language) set.add(r.language);
    });
    return ["All", ...Array.from(set)];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    if (selectedLang === "All") return repos;
    return repos.filter((r) => r.language === selectedLang);
  }, [repos, selectedLang]);

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="border-t border-borderCyber/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="github-heading"
            eyebrow="08 // Open Repositories"
            title="GitHub Activity"
            description="Public repositories synced directly from github.com/ahmedalawar with verified fallback data—displaying only factual repository metadata."
          />

          <Reveal className="mb-10 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-lg border border-borderCyber bg-midnight px-3 py-1.5 font-mono text-xs text-silver">
              <span
                className={`h-2 w-2 rounded-full ${
                  sourceState === "live"
                    ? "bg-ice"
                    : sourceState === "syncing"
                    ? "bg-electric animate-pulse"
                    : "bg-silver"
                }`}
                aria-hidden="true"
              />
              {sourceState === "live"
                ? `Live GitHub API (${repos.length} public repos)`
                : sourceState === "syncing"
                ? "Syncing GitHub API..."
                : sourceState === "rate-limited"
                ? `GitHub API Rate-Limited — Verified Snapshot (${repos.length} repos)`
                : `Verified Snapshot (${repos.length} public repos)`}
            </span>

            <button
              type="button"
              onClick={fetchRepos}
              className="inline-flex items-center gap-1.5 rounded-lg border border-borderCyber bg-slateDeep px-3 py-1.5 font-mono text-xs text-cloud transition-colors hover:border-electric"
              aria-label="Refresh repositories from GitHub API"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-ice ${
                  sourceState === "syncing" ? "animate-spin" : ""
                }`}
                aria-hidden="true"
              />
              Refresh
            </button>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-electric px-3.5 py-1.5 text-xs font-medium text-cloud transition-colors hover:bg-electric/90"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              View Profile
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        {/* Language filters */}
        <Reveal className="mb-6 flex flex-wrap items-center gap-2">
          {languages.map((lang) => {
            const isActive = selectedLang === lang;
            return (
              <button
                key={lang}
                type="button"
                onClick={() => setSelectedLang(lang)}
                aria-pressed={isActive}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                  isActive
                    ? "border-ice bg-slateDeep text-cloud"
                    : "border-borderCyber bg-midnight/80 text-silver hover:border-electric/60 hover:text-cloud"
                }`}
              >
                {lang}
              </button>
            );
          })}
        </Reveal>

        {/* Repository Cards Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredRepos.map((repo, idx) => (
            <Reveal key={repo.name} delay={Math.min(idx * 0.03, 0.25)}>
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between rounded-card border border-borderCyber bg-slateDeep/60 p-5 transition-all duration-200 hover:border-electric/75 hover:bg-slateDeep/85 hover:shadow-arctic-hover"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <FolderGit2
                        className="h-4 w-4 shrink-0 text-ice"
                        aria-hidden="true"
                      />
                      <h3 className="truncate font-mono text-sm font-medium text-cloud group-hover:text-ice transition-colors">
                        {repo.name}
                      </h3>
                    </div>
                    <ExternalLink
                      className="h-3.5 w-3.5 shrink-0 text-silver transition-colors group-hover:text-electric"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-silver">
                    {repo.description
                      ? repo.description
                      : "Public repository on github.com/ahmedalawar."}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-borderCyber/70 pt-3 font-mono text-[11px] text-silver">
                  <span className="inline-flex items-center gap-1.5">
                    {repo.language ? (
                      <>
                        <span
                          className={`h-2 w-2 rounded-full ${
                            LANGUAGE_DOT[repo.language] ?? "bg-silver"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="text-cloud/90">{repo.language}</span>
                      </>
                    ) : (
                      <>
                        <Code2 className="h-3.5 w-3.5 text-silver/70" aria-hidden="true" />
                        <span>Repository</span>
                      </>
                    )}
                  </span>
                  <span className="text-electric group-hover:text-ice">
                    Open repo →
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
