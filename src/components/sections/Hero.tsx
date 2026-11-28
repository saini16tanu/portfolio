import type { CSSProperties } from "react";
import { profile, site, socials } from "@/data/portfolio";
import PhotoCard from "../fx/PhotoCard";
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from "../icons";
import { Button } from "../ui";
import AlgoTicker from "./AlgoTicker";
import Typing from "./Typing";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const iconLink =
  "grid h-10 w-10 place-items-center rounded-[10px] border border-line text-muted transition-colors duration-200 hover:border-peach/50 hover:text-fg";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center pb-16 pt-28">
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_360px] lg:gap-16">
        <div>
          <p className="font-mono text-[13px] text-muted">
            <span className="text-accent">$</span> <span className="boot-cmd">whoami</span> <span className="boot-out">→ tanu saini</span>
          </p>

          <p className="hero-in mt-8 font-mono text-sm text-accent" style={d(0)}>
            {profile.hello}
          </p>
          <h1 className="hero-in mt-3 text-5xl font-semibold tracking-[-0.045em] text-fg sm:text-7xl" style={d(0.05)}>
            {profile.name}
          </h1>
          <p className="hero-in mt-4 max-w-[60ch] text-lg text-fg/80 sm:text-xl" style={d(0.1)}>
            {profile.role}
          </p>
          <p className="hero-in mt-4 min-h-[1.6em] font-mono text-sm text-muted sm:text-[15px]" style={d(0.15)}>
            <span className="text-peach">~</span> currently <Typing phrases={profile.typing} />
          </p>

          <div className="hero-in mt-9 flex flex-wrap items-center gap-3" style={d(0.2)}>
            <Button href="#projects">View projects</Button>
            <Button href={site.resume} variant="outline" external>
              Resume ↗
            </Button>
            <div className="ml-1 flex gap-2">
              <a href={socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconLink}>
                <GitHubIcon size={17} />
              </a>
              <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconLink}>
                <LinkedInIcon size={16} />
              </a>
              <a href={socials.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode" className={iconLink}>
                <LeetCodeIcon size={16} />
              </a>
            </div>
          </div>

          <p className="hero-in mt-7 flex items-center gap-2.5 font-mono text-[13px] text-muted" style={d(0.25)}>
            <span className="pulse relative inline-block h-2 w-2 rounded-full bg-accent" aria-hidden />
            {profile.availability}
          </p>
        </div>

        <figure className="hero-in mx-auto w-full max-w-[340px] px-6 sm:px-0" style={d(0.15)}>
          <PhotoCard src={profile.photo} alt="Tanu Saini, smiling, wearing round glasses and a maroon blazer" />
          <figcaption className="mt-5 text-center font-mono text-[12px] text-muted">
            <span className="text-accent">tanu@portfolio</span>:~$ <span className="caret ml-0.5 h-3" />
          </figcaption>
        </figure>
      </div>
      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl">
        <AlgoTicker />
      </div>
    </section>
  );
}
