"use client";

import LeaveRequestsCover from "./leave-requests";
import { PaperPulseCover, RagCover } from "./illustrated";
import Slideshow from "./slideshow";

/**
 * Animated cover for a project card (and its detail view).
 * PaperPulse: bars grow + gauges fill · LeaveDesk: leave requests get approved ·
 * Micro World RAG: pages flow into a vector graph → chat answer ·
 * SHUNYA: real screenshots, tinted to match the dark theme.
 */
export default function ProjectCover({ id, images = [] }: { id: string; images?: string[] }) {
  if (id === "paperpulse") return <PaperPulseCover />;
  if (id === "leavedesk") return <LeaveRequestsCover />;
  if (id === "micro-world-rag") return <RagCover />;
  if (id === "shunya")
    return (
      <div className="absolute inset-0 [filter:saturate(0.85)_brightness(0.78)]">
        <Slideshow images={images} alt="SHUNYA screenshot" sizes="(min-width: 768px) 560px, 100vw" />
        {/* plum / wine tint so the bright game screenshots sit in the dark theme */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[#2a1530]/45 mix-blend-multiply" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(120% 80% at 80% 0%, rgb(185 166 255 / 0.18), transparent 60%), linear-gradient(180deg, transparent 40%, rgb(12 10 14 / 0.65))" }}
        />
      </div>
    );
  return null;
}
