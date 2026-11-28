import { Logo } from "../icons";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden pb-8">
      {/* nebula / aurora rising from the bottom */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px]">
        <div className="nebula nebula-a" />
        <div className="nebula nebula-b" />
        <div className="nebula nebula-c" />
        <div className="absolute inset-0 bg-[radial-gradient(rgb(239_234_242/0.5)_1px,transparent_1px)] [background-size:38px_38px] opacity-[0.07]" />
      </div>
      <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-28 text-center sm:px-8">
        <p className="text-2xl font-semibold tracking-[-0.03em] text-fg sm:text-4xl">
          From <span className="text-accent">zero</span> to <span className="text-peach">infinity</span>,
          <br className="sm:hidden" /> one commit at a time.
        </p>
        <p className="mt-3 font-mono text-[12px] text-muted">shunya · 0 → ∞</p>
      </div>
      <div className="relative border-t border-line/70 pt-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 font-mono text-[12px] text-muted sm:flex-row sm:px-8">
          <p className="flex items-center gap-2.5">
            <Logo size={22} />© 2026 Tanu Saini · Built with Next.js, Three.js &amp; Framer Motion
          </p>
          <a href="#top" className="link-u hover:text-fg">
            back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
