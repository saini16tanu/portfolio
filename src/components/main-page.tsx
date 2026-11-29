"use client";

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";
import AnimatedBackground from "@/components/animated-background";
import SkillsSection from "@/components/sections/skills";
import ExperienceSection from "@/components/sections/experience";
import ProjectsSection from "@/components/sections/projects";
import ContactSection from "@/components/sections/contact";
import HeroSection from "@/components/sections/hero";
import { AboutSection, CodingSection, OpenSourceSection } from "@/components/sections/about";
import type { MergedPRs } from "@/lib/live";

export default function MainPage({ prs, solved, prCount }: { prs: MergedPRs; solved: number; prCount: number }) {
  return (
    <SmoothScroll>
      <AnimatedBackground />
      <main className={cn("bg-transparent canvas-overlay-mode")}>
        <HeroSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <AboutSection solved={solved} prs={prCount} />
        <CodingSection solved={solved} />
        <OpenSourceSection prs={prs} count={prCount} />
        <ContactSection />
      </main>
    </SmoothScroll>
  );
}
