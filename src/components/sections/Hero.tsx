"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { profile, site, socials } from "@/data/portfolio";
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from "../icons";
import { ButtonLink, IconLink } from "../ui";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const [hs, he] = profile.highlight;

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center pb-20 pt-32 sm:pt-36">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-lav sm:text-sm"
          >
            {profile.greeting}
          </motion.p>

          <h1 className="font-display text-[2.6rem] font-semibold leading-[1.05] tracking-[-0.03em] text-fg sm:text-6xl lg:text-7xl">
            <span className="sr-only">{profile.headline.join(" ")}</span>
            <span aria-hidden>
              {profile.headline.map((w, i) => (
                <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-top">
                  <motion.span
                    className={`inline-block ${i >= hs && i <= he ? "text-gradient" : ""}`}
                    initial={{ y: "105%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{ duration: 0.75, delay: 0.1 + i * 0.05, ease: EASE }}
                  >
                    {w}
                  </motion.span>
                  {i < profile.headline.length - 1 && " "}
                </span>
              ))}
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.75, ease: EASE }}
          >
            <p className="mt-6 font-mono text-sm text-peach sm:text-base">{profile.role}</p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{profile.intro}</p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href="#projects" icon={<ArrowUpRight size={16} />}>
                View my work
              </ButtonLink>
              <ButtonLink href={site.resume} variant="ghost" download icon={<Download size={16} />}>
                Download Resume
              </ButtonLink>
              <div className="flex items-center gap-2 sm:ml-1">
                <IconLink href={socials.github} label="GitHub profile">
                  <GitHubIcon size={18} />
                </IconLink>
                <IconLink href={socials.linkedin} label="LinkedIn profile">
                  <LinkedInIcon size={17} />
                </IconLink>
                <IconLink href={socials.leetcode} label="LeetCode profile">
                  <LeetCodeIcon size={17} />
                </IconLink>
              </div>
            </div>

            <p className="mt-8 inline-flex items-center gap-2.5 text-sm text-fg/85">
              <span className="pulse-dot relative inline-block h-2.5 w-2.5 rounded-full bg-mint" aria-hidden />
              {profile.availability}
            </p>
          </motion.div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted transition-colors hover:text-lav sm:flex"
      >
        scroll
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown size={14} />
        </motion.span>
      </a>
    </section>
  );
}
