"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { profile, site, socials } from "@/data/portfolio";
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from "../icons";
import { Button, Reveal, Section } from "../ui";
import ContactForm from "./ContactForm";

const LINKS = [
  { label: "GitHub", href: socials.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: socials.linkedin, Icon: LinkedInIcon },
  { label: "LeetCode", href: socials.leetcode, Icon: LeetCodeIcon },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = socials.email;
    }
  };

  return (
    <Section id="contact" index="07" label="contact" title="Contact">
      <Reveal>
        <p className="text-4xl font-semibold tracking-[-0.04em] text-fg sm:text-6xl">Let&apos;s build something.</p>
        <p className="mt-5 max-w-[60ch] text-[17px] leading-relaxed text-fg/75">
          I&apos;m looking for SWE and full-stack internships. Send a message here or email me directly.
        </p>
      </Reveal>

      <div className="mt-10 grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal delay={0.08}>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center overflow-hidden rounded-[10px] border border-line bg-surface/70">
              <a href={socials.email} className="link-u px-4 py-2.5 font-mono text-sm text-fg">
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copy}
                aria-label={copied ? "Email copied" : "Copy email address"}
                className="flex items-center gap-1.5 border-l border-line px-3 py-2.5 font-mono text-[12px] text-muted transition-colors hover:bg-bg hover:text-fg"
              >
                {copied ? <Check size={14} className="text-accent" /> : <Copy size={14} />}
                <span aria-live="polite">{copied ? "copied" : "copy"}</span>
              </button>
            </div>
            <Button href={site.resume} variant="outline" external>
              Resume ↗
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
            {LINKS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
                >
                  <Icon size={16} className="transition-colors group-hover:text-accent" />
                  <span className="link-u">{label}</span> ↗
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.12}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
