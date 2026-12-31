"use client";

import React, { useEffect, useState } from "react";
import { Command, Menu, Terminal, X, ArrowUp } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";

interface NavbarProps {
  activeSection: string;
  onOpenPalette: () => void;
}

const PRIMARY_NAV = NAV_ITEMS.filter((item) =>
  ["about", "skills", "ecosystem", "experience", "projects", "journey", "certifications", "github", "contact"].includes(
    item.id
  )
);

export function Navbar({ activeSection, onOpenPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
          scrolled
            ? "border-b border-borderCyber/90 bg-obsidian/90 backdrop-blur-md"
            : "border-b border-transparent bg-obsidian/55 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand identity */}
          <a
            href="#hero"
            className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg py-1 focus-visible:outline-none"
            aria-label="AHMED.OS Home"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-borderCyber bg-slateDeep text-ice transition-colors group-hover:border-electric">
              <Terminal className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-heading text-sm font-bold tracking-wider text-cloud">
                {PROFILE.brand}
              </span>
              <span className="mt-0.5 font-mono text-[10px] tracking-wide text-silver whitespace-nowrap">
                DEVOPS // CLOUD
              </span>
            </div>
          </a>

          {/* Desktop navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 xl:flex"
          >
            {PRIMARY_NAV.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-slateDeep/90 text-cloud"
                      : "text-silver hover:bg-slateDeep/45 hover:text-cloud"
                  }`}
                >
                  {isActive ? (
                    <span
                      className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-ice align-middle"
                      aria-hidden="true"
                    />
                  ) : null}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Compact desktop nav for md-lg screens */}
          <nav
            aria-label="Compact navigation"
            className="hidden items-center gap-1 md:flex xl:hidden"
          >
            {PRIMARY_NAV.filter((i) =>
              ["about", "skills", "experience", "projects", "certifications", "contact"].includes(
                i.id
              )
            ).map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-slateDeep text-cloud"
                      : "text-silver hover:bg-slateDeep/45 hover:text-cloud"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-borderCyber bg-slateDeep/80 px-2.5 py-1.5 text-xs text-silver transition-colors hover:border-electric/70 hover:text-cloud"
              aria-label="Open command palette (Ctrl+K)"
            >
              <Command className="h-3.5 w-3.5 shrink-0 text-ice" aria-hidden="true" />
              <span className="hidden sm:inline whitespace-nowrap">Quick Jump</span>
              <kbd className="whitespace-nowrap rounded border border-borderCyber bg-obsidian px-1.5 py-0.5 font-mono text-[10px] text-silver">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-borderCyber bg-slateDeep text-cloud transition-colors hover:border-electric md:hidden"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileOpen ? (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-borderCyber bg-midnight px-4 py-4 md:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {PRIMARY_NAV.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors ${
                      isActive
                        ? "border-ice/50 bg-slateDeep text-cloud"
                        : "border-borderCyber/70 bg-obsidian/60 text-silver hover:border-electric/60 hover:text-cloud"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? "bg-ice" : "bg-borderCyber"
                      }`}
                      aria-hidden="true"
                    />
                    {item.label}
                  </a>
                );
              })}
            </div>
          </nav>
        ) : null}
      </header>

      {/* Floating quick access pill on scroll */}
      {scrolled ? (
        <div className="fixed bottom-5 right-5 z-30 flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex items-center gap-2 rounded-full border border-borderCyber bg-midnight/95 px-3.5 py-2 text-xs font-medium text-cloud shadow-arctic backdrop-blur-md transition-colors hover:border-electric"
            aria-label="Open Command Palette"
          >
            <Command className="h-3.5 w-3.5 text-ice" aria-hidden="true" />
            <span className="font-mono">Ctrl+K</span>
          </button>
          <a
            href="#hero"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-borderCyber bg-midnight/95 text-silver shadow-arctic backdrop-blur-md transition-colors hover:border-electric hover:text-cloud"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      ) : null}
    </>
  );
}
