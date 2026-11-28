"use client";

import { ArrowUpRight, GitMerge, Sparkles } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { openSource, profile, socials } from "@/data/portfolio";
import { GitHubIcon } from "../icons";
import { Reveal, SectionHeading, TiltCard } from "../ui";

const GitHubCalendar = dynamic(() => import("react-github-calendar").then((m) => m.GitHubCalendar), {
  ssr: false,
  loading: () => <div className="h-[140px] w-full animate-pulse rounded-xl bg-white/[0.03]" />,
});

function prTitle(t: string) {
  // render `code` spans from PR titles
  return t.split("`").map((part, i) =>
    i % 2 ? (
      <code key={i} className="rounded bg-white/[0.06] px-1 py-0.5 font-mono text-[0.85em] text-peach">
        {part}
      </code>
    ) : (
      part
    ),
  );
}

export default function OpenSource() {
  const prsUrl = `https://github.com/stdlib-js/stdlib/pulls?q=is%3Apr+author%3A${openSource.githubUser}+is%3Amerged`;

  return (
    <section id="open-source" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          kicker="Open source"
          title={
            <>
              Merged into <span className="text-gradient">real codebases</span>
            </>
          }
          sub={openSource.summary}
        />

        <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
          {/* profile card */}
          <Reveal className="h-full">
            <TiltCard className="h-full p-7" max={5}>
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl ring-2 ring-lav/40">
                  <Image src={profile.avatar} alt={`${profile.name} GitHub avatar`} fill sizes="64px" className="object-cover" />
                </div>
                <div>
                  <p className="font-display text-lg font-semibold">{profile.name}</p>
                  <a
                    href={socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline font-mono text-sm text-lav"
                  >
                    @{openSource.githubUser}
                  </a>
                </div>
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <dt className="font-mono text-[11px] text-muted">Merged PRs</dt>
                  <dd className="text-gradient font-display text-3xl font-semibold">{openSource.prs.length}</dd>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <dt className="font-mono text-[11px] text-muted">Org</dt>
                  <dd className="mt-1.5 font-display text-lg font-semibold">stdlib-js</dd>
                </div>
              </dl>

              <a
                href={openSource.currentHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-start gap-3 rounded-2xl border border-mint/25 bg-mint/[0.06] p-4 transition-colors duration-300 hover:border-mint/50"
              >
                <Sparkles size={18} className="mt-0.5 shrink-0 text-mint" />
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-mint">Currently</span>
                  <span className="text-sm text-fg/90">{openSource.current}</span>
                </span>
              </a>

              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white/[0.06] px-4 py-2.5 text-sm font-medium transition-all duration-300 hover:scale-[1.03] hover:bg-white/10"
              >
                <GitHubIcon size={16} /> View GitHub profile
              </a>
            </TiltCard>
          </Reveal>

          {/* PR list */}
          <Reveal delay={0.1}>
            <div className="glass rounded-3xl p-3 sm:p-4">
              <div className="flex items-center justify-between px-3 pb-3 pt-2">
                <p className="font-mono text-xs text-muted">stdlib-js/stdlib · merged</p>
                <a
                  href={prsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex items-center gap-1 font-mono text-xs text-lav"
                >
                  All PRs <ArrowUpRight size={12} />
                </a>
              </div>
              <ul className="space-y-1">
                {openSource.prs.map((pr) => (
                  <li key={pr.number}>
                    <a
                      href={`https://github.com/${pr.repo}/pull/${pr.number}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-3 rounded-2xl px-3 py-3.5 transition-all duration-300 hover:bg-white/[0.05]"
                    >
                      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-lav/15 text-lav transition-transform duration-300 group-hover:scale-110">
                        <GitMerge size={15} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm leading-snug text-fg/90">{prTitle(pr.title)}</span>
                        <span className="mt-1 block font-mono text-[11px] text-muted">
                          #{pr.number} · merged {pr.date}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={16}
                        className="mt-1 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lav"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-6">
          <div className="glass gh-calendar rounded-3xl p-5 sm:p-7">
            <p className="mb-4 font-mono text-xs text-muted">GitHub contributions · last year</p>
            <div className="overflow-x-auto pb-1 text-fg/80">
              <GitHubCalendar
                username={openSource.githubUser}
                colorScheme="dark"
                blockSize={12}
                blockMargin={4}
                fontSize={12}
                theme={{ dark: ["#1b1626", "#3a2f63", "#6a58b8", "#b9a6ff", "#ffb59e"] }}
                errorMessage="Could not load the contribution calendar right now."
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
