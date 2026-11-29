"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "@/data/portfolio";

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Please enter a valid email.";
  if (f.subject.trim().length < 3) e.subject = "Please add a short subject.";
  if (f.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
  return e;
}

/** Folded paper plane (two-tone faces give it depth). */
function Plane() {
  return (
    <svg width="46" height="38" viewBox="0 0 46 38" aria-hidden>
      <path d="M1 17 L45 1 L19 23 Z" fill="#b9a6ff" />
      <path d="M19 23 L45 1 L27 37 Z" fill="#8c2f55" />
      <path d="M19 23 L22 31 L27 37 Z" fill="#ffb59e" />
    </svg>
  );
}

const field =
  "w-full rounded-[10px] border bg-background/70 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground-foreground/60 outline-none transition-colors focus:border-lav/70";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [flights, setFlights] = useState(0);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const f: Fields = {
      name: String(d.get("name") ?? ""),
      email: String(d.get("email") ?? ""),
      subject: String(d.get("subject") ?? ""),
      message: String(d.get("message") ?? ""),
    };
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    if (!KEY) {
      const body = `${f.message}\n\n— ${f.name} (${f.email})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      setFlights((n) => n + 1);
      return;
    }

    setStatus("sending");
    try {
      // FormData + no custom headers = a "simple" request, so the browser skips the CORS preflight
      const body = new FormData();
      body.append("access_key", KEY);
      body.append("from_name", "Portfolio contact form");
      body.append("subject", `[Portfolio] ${f.subject}`);
      body.append("name", f.name);
      body.append("email", f.email);
      body.append("message", f.message);
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message || "Send failed");
      setStatus("sent");
      setFlights((n) => n + 1);
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  const err = (k: keyof Fields) =>
    errors[k] ? (
      <span id={`${k}-err`} className="mt-1 block font-mono text-[11px] text-peach">
        {errors[k]}
      </span>
    ) : null;
  const cls = (k: keyof Fields) => `${field} ${errors[k] ? "border-peach/70" : "border-border"}`;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative"
      aria-label="Contact form"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block font-mono text-[11px] text-muted-foreground">name</span>
          <input
            name="name"
            autoComplete="name"
            placeholder="Your name"
            className={cls("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-err" : undefined}
          />
          {err("name")}
        </label>
        <label className="block">
          <span className="mb-1.5 block font-mono text-[11px] text-muted-foreground">email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            className={cls("email")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-err" : undefined}
          />
          {err("email")}
        </label>
      </div>
      <label className="mt-4 block">
        <span className="mb-1.5 block font-mono text-[11px] text-muted-foreground">subject</span>
        <input
          name="subject"
          placeholder="Internship opportunity"
          className={cls("subject")}
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? "subject-err" : undefined}
        />
        {err("subject")}
      </label>
      <label className="mt-4 block">
        <span className="mb-1.5 block font-mono text-[11px] text-muted-foreground">message</span>
        <textarea
          name="message"
          rows={5}
          placeholder="Hi Tanu, ..."
          className={`${cls("message")} resize-none`}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-err" : undefined}
        />
        {err("message")}
      </label>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="min-h-[1.25rem] font-mono text-[12px]">
          {status === "sent" && (
            <span className="inline-flex items-center gap-1.5 text-lav">
              <Check size={14} /> Thanks! I&apos;ll reply within 24 hours.
            </span>
          )}
          {status === "mailto" && <span className="text-lav">Opening your email app…</span>}
          {status === "error" && (
            <span className="text-peach">
              Couldn&apos;t send. Please email{" "}
              <a className="link-u" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </span>
          )}
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="relative inline-flex items-center gap-2 rounded-[10px] bg-brand px-5 py-2.5 text-sm font-medium text-[#0c0a0e] transition-[filter,opacity] hover:brightness-110 disabled:opacity-70"
        >
          {status === "sending" ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
      </div>

      {/* paper plane flies off along a curve after sending */}
      <AnimatePresence>
        {flights > 0 && (
          <motion.div
            key={flights}
            aria-hidden
            className="pointer-events-none absolute bottom-6 right-24"
            style={{ perspective: 400 }}
            initial={{ x: 0, y: 0, rotate: 0, rotateY: 0, opacity: 1, scale: 1 }}
            animate={{
              x: [0, 60, 160, 320],
              y: [0, -70, -150, -320],
              rotate: [0, -12, -24, -36],
              rotateY: [0, 25, 50, 70],
              scale: [1, 1.1, 0.9, 0.6],
              opacity: [1, 1, 1, 0],
            }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
          >
            <Plane />
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
