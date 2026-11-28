import { Logo } from "../icons";

export default function Footer() {
  return (
    <footer className="border-t border-line/70 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 font-mono text-[12px] text-muted sm:flex-row sm:px-8">
        <p className="flex items-center gap-2.5">
          <Logo size={22} />© 2026 Tanu Saini · Built with Next.js, Three.js &amp; Framer Motion
        </p>
        <a href="#top" className="link-u hover:text-fg">
          back to top ↑
        </a>
      </div>
    </footer>
  );
}
