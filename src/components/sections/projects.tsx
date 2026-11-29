"use client";
import React, { useState } from "react";
import {
  ResponsiveDialog,
  ResponsiveDialogContent,
  ResponsiveDialogTrigger,
} from "../ui/responsive-dialog";
import { FloatingDock } from "../ui/floating-dock";
import { ScrollArea } from "../ui/scroll-area";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

import projects, { Project } from "@/data/projects";
import { moreProjects } from "@/data/portfolio";
import { SectionHeader } from "./section-header";

import SectionWrapper from "../ui/section-wrapper";
import ProjectCover from "../covers";

const ProjectsSection = () => {
  return (
    <SectionWrapper id="projects" className="pointer-events-auto relative z-10 bg-background"><div className="max-w-6xl mx-auto px-4 py-24">
      <SectionHeader id="projects" title="My projects" accent="projects" desc="Things I have built, best first. Click a card for details." className="static mb-14" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <h3 className="mt-20 mb-6 font-display text-2xl font-bold tracking-tight">More projects</h3>
      <div className="pointer-events-auto grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {moreProjects.map((m) => (
          <div
            key={m.name}
            className="group flex flex-col rounded-xl border border-border bg-card/80 p-5 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-lav/50"
          >
            <span className="w-fit rounded-md border border-border px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
              {m.category} · {m.year}
            </span>
            <h4 className="mt-3 font-semibold tracking-tight">{m.name}</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{m.line}</p>
            <p className="mt-3 font-mono text-[11px] text-muted-foreground/80">{m.stack.join(" · ")}</p>
            <div className="mt-auto flex gap-4 pt-4 font-mono text-xs">
              <Link href={m.repo} target="_blank" className="text-foreground/85 underline-offset-4 hover:text-lav hover:underline">
                code ↗
              </Link>
              {m.live && (
                <Link href={m.live} target="_blank" className="text-foreground/85 underline-offset-4 hover:text-peach hover:underline">
                  live ↗
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
      </div>
    </SectionWrapper>
  );
};

const ProjectCard = ({ project }: { project: Project }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="w-full">
      <ResponsiveDialog>
        <ResponsiveDialogTrigger className="bg-transparent flex justify-center w-full">
          <div
            className="group relative w-full h-auto rounded-xl overflow-hidden bg-card ring-1 ring-border transition-[box-shadow] duration-500 hover:ring-lav/40 hover:shadow-[0_24px_60px_-28px_rgba(185,166,255,0.6)]"
            style={{ aspectRatio: "3/2" }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocus={() => setIsHovered(true)}
            onBlur={() => setIsHovered(false)}
          >
            {/* `src` can be any aspect ratio (tall pages pan, normal ones fit);
                a plum gradient sits behind it. */}
            {/* illustrated covers stop above the title bar so no text overlaps; photos fill the card */}
            <div
              className={`absolute inset-x-0 top-0 transition-transform duration-700 ease-out group-hover:scale-[1.05] ${
                project.id === "shunya" ? "bottom-0" : "bottom-20"
              }`}
            >
              <ProjectCover id={project.id} images={project.screenshots} />
            </div>
            <div className="absolute w-full h-24 bottom-0 left-0 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none z-10">
              <div className="flex flex-col h-full items-start justify-end p-4">
                <div className="text-lg text-left [text-shadow:0_1px_4px_rgba(0,0,0,0.6)]">
                  {project.title}
                </div>
                <div className="text-xs bg-primary text-primary-foreground rounded-lg w-fit px-2">
                  {project.category}
                </div>
              </div>
            </div>
          </div>
        </ResponsiveDialogTrigger>

        <ResponsiveDialogContent className="md:max-w-4xl md:h-[85vh] md:!flex md:flex-col md:overflow-hidden md:p-0 md:gap-0">
          {/* Sticky header */}
          <div className="shrink-0 border-b border-border bg-background/80 backdrop-blur-sm px-8 py-5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <h4 className="font-display text-xl md:text-2xl font-bold text-foreground tracking-tight truncate">
                  {project.title}
                </h4>
                <span className="shrink-0 text-[11px] uppercase tracking-widest text-muted-foreground border border-border rounded-full px-3 py-0.5">
                  {project.category}
                </span>
              </div>
              <div className="shrink-0 flex items-center gap-4">
                {project.github && project.github !== "#" && (
                  <Link
                    href={project.github}
                    target="_blank"
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors underline underline-offset-2"
                  >
                    Source
                  </Link>
                )}
                {project.live && project.live !== "#" && (
                  <Link href={project.live} target="_blank">
                    <button className="group flex items-center gap-2 bg-primary text-primary-foreground text-sm font-medium px-4 py-1.5 rounded-full hover:bg-primary/80 transition-colors">
                      Visit
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Scrollable content */}
          <ScrollArea className="flex-1" type="always" data-lenis-prevent>
            <div className="px-8 py-8">
              {/* Tech stack */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="flex flex-col md:flex-row gap-6 md:gap-10 mb-10"
              >
                {project.skills.frontend?.length > 0 && (
                  <div className="flex flex-col items-center md:items-start gap-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
                      Frontend
                    </span>
                    <FloatingDock items={project.skills.frontend} />
                  </div>
                )}
                {project.skills.backend?.length > 0 && (
                  <div className="flex flex-col items-center md:items-start gap-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
                      Backend
                    </span>
                    <FloatingDock items={project.skills.backend} />
                  </div>
                )}
              </motion.div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent mb-10" />

              {/* Project content */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {project.content}
              </motion.div>
            </div>
          </ScrollArea>

        </ResponsiveDialogContent>
      </ResponsiveDialog>
    </div>
  );
};

export default ProjectsSection;
