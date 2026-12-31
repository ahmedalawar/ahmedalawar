"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Terminal as TerminalIcon, RotateCcw } from "lucide-react";
import {
  CERTIFICATIONS,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import {
  MAX_TERMINAL_INPUT_LENGTH,
  sanitizeTerminalInput,
} from "@/lib/security";

interface TerminalEntry {
  id: number;
  command: string;
  output: string[];
  isError?: boolean;
}

const SUPPORTED_COMMANDS = [
  "help",
  "whoami",
  "about",
  "skills",
  "projects",
  "experience",
  "certifications",
  "contact",
  "clear",
] as const;

const EXTRA_COMMANDS = ["current-focus", "location", "github", "resume"] as const;
const ALL_COMMANDS = [...SUPPORTED_COMMANDS, ...EXTRA_COMMANDS] as const;
const COMMAND_ALLOWLIST: ReadonlySet<string> = new Set(ALL_COMMANDS);

const INITIAL_ENTRIES: TerminalEntry[] = [
  {
    id: 1,
    command: "whoami",
    output: ["Ahmed Alawar — DevOps Engineer | Cloud & Infrastructure"],
  },
  {
    id: 2,
    command: "current-focus",
    output: ["DevOps | Linux | Cloud | Automation"],
  },
  {
    id: 3,
    command: "location",
    output: ["Cairo, Egypt"],
  },
];

function evaluateCommand(raw: string): { lines: string[]; isError?: boolean; clear?: boolean } {
  const sanitized = sanitizeTerminalInput(raw);
  const cmd = sanitized.toLowerCase();

  // Explicit allowlist gate: rejects unknown commands, prototype keys, and shell/HTML payloads
  if (!COMMAND_ALLOWLIST.has(cmd)) {
    const safePrefix = cmd.replace(/[^a-z-]/g, "").slice(0, 2);
    const suggestion =
      safePrefix.length >= 2
        ? ALL_COMMANDS.find((c) => c.startsWith(safePrefix))
        : undefined;
    return {
      isError: true,
      lines: [
        `Command not recognized: "${sanitized}".`,
        suggestion
          ? `Did you mean "${suggestion}"? Type "help" to list supported portfolio commands.`
          : 'Type "help" to see all supported portfolio commands.',
      ],
    };
  }

  switch (cmd) {
    case "help":
      return {
        lines: [
          "AHMED.OS Portfolio Console — Available Commands:",
          "  whoami          Identity & engineering positioning",
          "  about           Education & DevOps transition overview",
          "  skills          Core infrastructure, cloud, backend & security stack",
          "  projects        Featured engineering & lab projects",
          "  experience      Professional experience timeline",
          "  certifications  Verified cloud & technical credentials",
          "  contact         Email, LinkedIn, GitHub & location",
          "  clear           Reset console output",
          "Tip: Press Tab to autocomplete or ↑/↓ to cycle history.",
        ],
      };

    case "whoami":
      return {
        lines: [
          `${PROFILE.name}`,
          `${PROFILE.positioning}`,
          `Identity: ${PROFILE.brand} — ${PROFILE.brandSub}`,
        ],
      };

    case "current-focus":
      return {
        lines: ["DevOps | Linux | Cloud | Automation"],
      };

    case "location":
      return {
        lines: [PROFILE.location],
      };

    case "about":
      return {
        lines: [
          `Degree : ${PROFILE.education.degree}, ${PROFILE.education.institution} (${PROFILE.education.period})`,
          "Focus  : Transitioning backend software, networking & cybersecurity foundations into DevOps & Cloud Infrastructure.",
          "Stack  : Linux (Ubuntu/Kali), Docker, Nginx, AWS, Huawei Cloud, Python/Django, Bash & Network Defense.",
        ],
      };

    case "skills":
      return {
        lines: SKILL_CATEGORIES.map(
          (cat) =>
            `[${cat.title}] ${cat.skills.map((s) => s.name).join(", ")}`
        ),
      };

    case "projects":
      return {
        lines: PROJECTS.map(
          (p, i) =>
            `0${i + 1}. ${p.title} (${p.category}) — ${p.stack.slice(0, 4).join(", ")}`
        ),
      };

    case "experience":
      return {
        lines: EXPERIENCES.flatMap((exp) => [
          `• ${exp.role} — ${exp.organization} (${exp.period})`,
          `  ${exp.summary}`,
        ]),
      };

    case "certifications":
      return {
        lines: CERTIFICATIONS.map(
          (c) =>
            `✓ ${c.title} (${c.date})${c.credentialId ? ` [ID: ${c.credentialId}]` : ""}`
        ),
      };

    case "contact":
      return {
        lines: [
          `Email    : ${PROFILE.email}`,
          `LinkedIn : ${PROFILE.linkedin}`,
          `GitHub   : ${PROFILE.github}`,
          `Location : ${PROFILE.location}`,
        ],
      };

    case "github":
      return {
        lines: [
          `GitHub Profile : ${PROFILE.github}`,
          "Key Verified Repos:",
          "  - Icareer_Help_desk_IT (Python / Django RBAC Ticketing System)",
          "  - alx-system_engineering-devops (Shell / Linux / Web Stack Labs)",
          "  - AirBnB_clone (Python) & simple_shell (C)",
        ],
      };

    case "resume":
      return {
        lines: [
          "Resume PDF available at /Ahmed_Alawar_CV.pdf",
          'Use the "Download Resume" button in the Hero section to save a local copy.',
        ],
      };

    case "clear":
      return { lines: [], clear: true };

    default:
      return {
        isError: true,
        lines: ['Type "help" to see all supported portfolio commands.'],
      };
  }
}

export function InteractiveTerminal() {
  const [entries, setEntries] = useState<TerminalEntry[]>(INITIAL_ENTRIES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>(["whoami", "current-focus", "location"]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const nextId = useRef(10);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const autocompleteHint = useMemo(() => {
    const trimmed = input.trim().toLowerCase();
    if (!trimmed) return "";
    const match = ALL_COMMANDS.find((c) => c.startsWith(trimmed) && c !== trimmed);
    return match ?? "";
  }, [input]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries]);

  const runCommand = (rawCommand: string) => {
    const trimmed = sanitizeTerminalInput(rawCommand);
    if (!trimmed) return;

    const result = evaluateCommand(trimmed);
    setHistory((prev) => [...prev, trimmed]);
    setHistoryIdx(-1);
    setInput("");

    if (result.clear) {
      setEntries([]);
      return;
    }

    setEntries((prev) => [
      ...prev,
      {
        id: nextId.current++,
        command: trimmed,
        output: result.lines,
        isError: result.isError,
      },
    ]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand(input);
    } else if (e.key === "Tab") {
      if (autocompleteHint) {
        e.preventDefault();
        setInput(autocompleteHint);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx =
        historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx === -1) return;
      if (historyIdx >= history.length - 1) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        const nextIdx = historyIdx + 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  };

  const handleReset = () => {
    setEntries(INITIAL_ENTRIES);
    setInput("");
    setHistoryIdx(-1);
  };

  return (
    <div
      className="flex flex-col overflow-hidden rounded-card border border-borderCyber bg-midnight/95 shadow-arctic"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-borderCyber bg-obsidian/85 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-borderCyber" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-electric/65" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-ice/80" aria-hidden="true" />
          <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-silver">
            <TerminalIcon className="h-3.5 w-3.5 text-ice" aria-hidden="true" />
            ahmed@ahmed-os:~
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden rounded border border-borderCyber bg-slateDeep/70 px-1.5 py-0.5 font-mono text-[10px] text-silver sm:inline">
            portfolio-cli
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleReset();
            }}
            className="inline-flex items-center gap-1 rounded border border-borderCyber bg-slateDeep/70 px-2 py-0.5 font-mono text-[10px] text-silver transition-colors hover:border-electric hover:text-cloud"
            aria-label="Reset terminal output"
            title="Reset terminal"
          >
            <RotateCcw className="h-2.5 w-2.5" aria-hidden="true" />
            reset
          </button>
        </div>
      </div>

      {/* Scrollable output body */}
      <div
        ref={scrollRef}
        className="h-[290px] overflow-y-auto px-4 py-3.5 font-mono text-xs leading-relaxed sm:h-[320px] sm:text-[13px]"
        aria-live="polite"
        aria-label="Interactive portfolio terminal output"
      >
        {entries.length === 0 ? (
          <p className="text-silver/75">
            Console cleared. Type <span className="text-ice">help</span> or tap a command below.
          </p>
        ) : (
          <div className="space-y-3">
            {entries.map((entry) => (
              <div key={entry.id} className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="select-none text-ice">$</span>
                  <span className="font-medium text-cloud">{entry.command}</span>
                </div>
                <div
                  className={`pl-4 space-y-0.5 ${
                    entry.isError ? "text-amber-300/90" : "text-silver"
                  }`}
                >
                  {entry.output.map((line, idx) => (
                    <div key={idx} className="whitespace-pre-wrap break-words">
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Input prompt */}
      <div className="border-t border-borderCyber bg-obsidian/70 px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-xs sm:text-[13px]">
          <label htmlFor="terminal-input" className="select-none text-ice">
            $
          </label>
          <div className="relative flex-1">
            <input
              ref={inputRef}
              id="terminal-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              maxLength={MAX_TERMINAL_INPUT_LENGTH}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder='Type "help", "skills", "projects"...'
              className="w-full bg-transparent text-cloud placeholder:text-silver/50 focus:outline-none"
              aria-label="Portfolio terminal command input"
            />
            {autocompleteHint ? (
              <span
                className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 rounded border border-borderCyber bg-slateDeep px-1.5 py-0.5 text-[10px] text-ice"
                aria-hidden="true"
              >
                Tab → {autocompleteHint}
              </span>
            ) : null}
          </div>
        </div>
      </div>

      {/* Quick command chips (responsive mobile & mouse alternative) */}
      <div className="border-t border-borderCyber/80 bg-obsidian/95 px-3 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-silver/70">
            Quick run:
          </span>
          {SUPPORTED_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                runCommand(cmd);
              }}
              className="rounded-md border border-borderCyber bg-slateDeep/70 px-2 py-0.5 font-mono text-[11px] text-silver transition-colors hover:border-ice/60 hover:text-cloud"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
