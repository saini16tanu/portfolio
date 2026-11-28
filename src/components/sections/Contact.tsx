"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { contact, profile, socials } from "@/data/portfolio";
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from "../icons";
import { Magnetic, Reveal, SectionHeading } from "../ui";

const LINKS = [
  { label: "GitHub", href: socials.github, handle: "saini16tanu", Icon: GitHubIcon },
  { label: "LinkedIn", href: socials.linkedin, handle: "itstanusaini", Icon: LinkedInIcon },
  { label: "LeetCode", href: socials.leetcode, handle: "saini16tanu", Icon: LeetCodeIcon },
];

const field =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-fg placeholder:text-muted/70 outline-none transition-colors duration-300 focus:border-lav/70 focus:bg-white/[0.06]";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = socials.email;
    }
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const name = String(d.get("name") ?? "").trim();
    const from = String(d.get("email") ?? "").trim();
    const message = String(d.get("message") ?? "").trim();
    const subject = `Hello from ${name || "your portfolio"}`;
    const body = `${message}\n\n— ${name}${from ? ` (${from})` : ""}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          kicker="Contact"
          title={
            <>
              Let&apos;s build something <span className="text-gradient">together.</span>
            </>
          }
          sub={contact.text}
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="space-y-4">
            <div className="glass rounded-3xl p-6">
              <p className="font-mono text-xs text-muted">Email</p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a href={socials.email} className="link-underline break-all font-display text-xl font-semibold sm:text-2xl">
                  {profile.email}
                </a>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <Magnetic>
                  <button
                    type="button"
                    onClick={copy}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm transition-all duration-300 hover:scale-105 hover:border-lav/50"
                    aria-live="polite"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={copied ? "ok" : "copy"}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="inline-flex items-center gap-2"
                      >
                        {copied ? <Check size={15} className="text-mint" /> : <Copy size={15} />}
                        {copied ? "Copied!" : "Copy email"}
                      </motion.span>
                    </AnimatePresence>
                  </button>
                </Magnetic>
                <Magnetic>
                  <a
                    href={socials.email}
                    className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-ink transition-transform duration-300 hover:scale-105"
                  >
                    <Mail size={15} /> Send email
                  </a>
                </Magnetic>
              </div>
            </div>

            <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {LINKS.map(({ label, href, handle, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass group flex items-center gap-3 rounded-2xl px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-lav/40"
                  >
                    <Icon size={18} className="text-lav" />
                    <span className="flex-1">
                      <span className="block text-sm font-medium">{label}</span>
                      <span className="block font-mono text-[11px] text-muted">{handle}</span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lav"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="glass space-y-4 rounded-3xl p-6 sm:p-7" aria-label="Contact form">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block font-mono text-xs text-muted">Name</span>
                  <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
                </label>
                <label className="block">
                  <span className="mb-1.5 block font-mono text-xs text-muted">Email</span>
                  <input name="email" type="email" autoComplete="email" placeholder="you@company.com" className={field} />
                </label>
              </div>
              <label className="block">
                <span className="mb-1.5 block font-mono text-xs text-muted">Message</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Hi Tanu, we have an internship role..."
                  className={`${field} resize-none`}
                />
              </label>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-muted">Opens your email app with the message ready.</p>
                <Magnetic>
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-ink shadow-[0_8px_30px_-8px_rgba(185,166,255,0.7)] transition-all duration-300 hover:scale-[1.04]"
                  >
                    Send message
                    <Send size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </Magnetic>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
