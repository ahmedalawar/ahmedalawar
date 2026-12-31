"use client";

import React, { useEffect, useState } from "react";
import { NAV_ITEMS } from "@/data/portfolio";
import { ArcticBackground } from "./ArcticBackground";
import { Navbar } from "./Navbar";
import { CommandPalette } from "./CommandPalette";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { SkillsSection } from "./SkillsSection";
import { InfrastructureEcosystem } from "./InfrastructureEcosystem";
import { ExperienceSection } from "./ExperienceSection";
import { ProjectsSection } from "./ProjectsSection";
import { JourneySection } from "./JourneySection";
import { CertificationsSection } from "./CertificationsSection";
import { GitHubSection } from "./GitHubSection";
import { ContactSection } from "./ContactSection";

export function PortfolioShell() {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [paletteOpen, setPaletteOpen] = useState<boolean>(false);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Active section scroll spy
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen">
      <ArcticBackground />
      <Navbar
        activeSection={activeSection}
        onOpenPalette={() => setPaletteOpen(true)}
      />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
      />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <InfrastructureEcosystem />
        <ExperienceSection />
        <ProjectsSection />
        <JourneySection />
        <CertificationsSection />
        <GitHubSection />
        <ContactSection />
      </main>
    </div>
  );
}
