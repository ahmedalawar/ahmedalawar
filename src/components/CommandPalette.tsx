"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Award,
  Briefcase,
  Code2,
  Compass,
  Download,
  FolderGit2,
  GitBranch,
  Mail,
  Network,
  Search,
  Terminal,
  User,
  Wrench,
  X,
  ArrowRight,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { isSafeExternalUrl } from "@/lib/security";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  group: "Navigate" | "Actions";
  icon: React.ComponentType<{ className?: string }>;
  keywords: string[];
  action: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const navigateTo = (sectionId: string) => {
    onClose();
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState(null, "", `#${sectionId}`);
    }
  };

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: "about",
        label: "About",
        hint: "Engineering background & Benha University",
        group: "Navigate",
        icon: User,
        keywords: ["about", "bio", "education", "benha", "summary"],
        action: () => navigateTo("about"),
      },
      {
        id: "skills",
        label: "Skills",
        hint: "Linux, Docker, AWS, Python, Networking, Security",
        group: "Navigate",
        icon: Wrench,
        keywords: ["skills", "stack", "linux", "docker", "aws", "nginx", "python"],
        action: () => navigateTo("skills"),
      },
      {
        id: "ecosystem",
        label: "Infrastructure Ecosystem",
        hint: "Interactive AHMED.OS technology topology",
        group: "Navigate",
        icon: Network,
        keywords: ["ecosystem", "map", "diagram", "topology", "nodes"],
        action: () => navigateTo("ecosystem"),
      },
      {
        id: "experience",
        label: "Experience",
        hint: "iSchool Instructor & Freelance Backend Engineer",
        group: "Navigate",
        icon: Briefcase,
        keywords: ["experience", "career", "ischool", "freelance", "work"],
        action: () => navigateTo("experience"),
      },
      {
        id: "projects",
        label: "Projects",
        hint: "Dual-Branch VPN/IPS, HelpDesk Lite, FitMeal Pro",
        group: "Navigate",
        icon: FolderGit2,
        keywords: ["projects", "helpdesk", "vpn", "ips", "fitmeal", "alx"],
        action: () => navigateTo("projects"),
      },
      {
        id: "journey",
        label: "DevOps Journey",
        hint: "Completed, In Progress & Planned learning roadmap",
        group: "Navigate",
        icon: Compass,
        keywords: ["journey", "roadmap", "labs", "kubernetes", "cicd", "terraform"],
        action: () => navigateTo("journey"),
      },
      {
        id: "certifications",
        label: "Certifications",
        hint: "AWS CCP, Huawei HCCDA, McKinsey, Nginx",
        group: "Navigate",
        icon: Award,
        keywords: ["certifications", "aws", "huawei", "mckinsey", "nginx"],
        action: () => navigateTo("certifications"),
      },
      {
        id: "github",
        label: "GitHub",
        hint: "Verified public repositories from github.com/ahmedalawar",
        group: "Navigate",
        icon: GitBranch,
        keywords: ["github", "repos", "repositories", "code", "open source"],
        action: () => navigateTo("github"),
      },
      {
        id: "contact",
        label: "Contact",
        hint: "Email, LinkedIn, GitHub & Cairo location",
        group: "Navigate",
        icon: Mail,
        keywords: ["contact", "email", "linkedin", "hire", "connect"],
        action: () => navigateTo("contact"),
      },
      {
        id: "terminal",
        label: "Focus Interactive Terminal",
        hint: "Jump to hero terminal and run portfolio commands",
        group: "Actions",
        icon: Terminal,
        keywords: ["terminal", "shell", "cli", "commands", "whoami"],
        action: () => {
          onClose();
          const el = document.getElementById("terminal-input");
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
            setTimeout(() => el.focus(), 250);
          }
        },
      },
      {
        id: "download-resume",
        label: "Download Resume (PDF)",
        hint: "Ahmed_Alawar_CV.pdf",
        group: "Actions",
        icon: Download,
        keywords: ["resume", "cv", "pdf", "download"],
        action: () => {
          onClose();
          const a = document.createElement("a");
          a.href = PROFILE.resumePath;
          a.download = "Ahmed_Alawar_CV.pdf";
          a.click();
        },
      },
      {
        id: "open-github",
        label: "Open GitHub Profile",
        hint: "github.com/ahmedalawar",
        group: "Actions",
        icon: Code2,
        keywords: ["github", "external", "profile"],
        action: () => {
          onClose();
          if (isSafeExternalUrl(PROFILE.github)) {
            window.open(PROFILE.github, "_blank", "noopener,noreferrer");
          }
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [onClose]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.includes(q))
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-obsidian/75 px-4 pt-[12vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="AHMED.OS Command Palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-card border border-borderCyber bg-midnight shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search header */}
        <div className="flex items-center gap-3 border-b border-borderCyber px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-ice" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section or action (e.g. skills, projects, resume)..."
            aria-label="Search sections and commands"
            className="w-full bg-transparent text-sm text-cloud placeholder:text-silver/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-borderCyber bg-slateDeep p-1 text-silver transition-colors hover:text-cloud"
            aria-label="Close command palette"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Results list */}
        <div className="max-h-[360px] overflow-y-auto p-2" role="listbox">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-silver">
              No matching sections or actions for{" "}
              <span className="font-mono text-cloud">&quot;{query}&quot;</span>.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.action}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                    isSelected
                      ? "bg-slateDeep text-cloud ring-1 ring-electric/60"
                      : "text-silver hover:bg-slateDeep/60 hover:text-cloud"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                        isSelected
                          ? "border-ice/50 bg-obsidian text-ice"
                          : "border-borderCyber bg-obsidian/70 text-silver"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-cloud">
                          {item.label}
                        </span>
                        <span className="rounded bg-obsidian px-1.5 py-0.5 font-mono text-[10px] text-silver">
                          {item.group}
                        </span>
                      </div>
                      <p className="truncate text-xs text-silver">{item.hint}</p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-3.5 w-3.5 shrink-0 transition-opacity ${
                      isSelected ? "text-ice opacity-100" : "opacity-0"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })
          )}
        </div>

        {/* Footer legend */}
        <div className="flex items-center justify-between border-t border-borderCyber bg-obsidian/70 px-4 py-2.5 font-mono text-[11px] text-silver">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>Esc Close</span>
          </div>
          <span className="text-ice">AHMED.OS // PALETTE</span>
        </div>
      </div>
    </div>
  );
}
