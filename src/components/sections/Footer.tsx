import { socials } from "@/data/portfolio";
import { GitHubIcon, LeetCodeIcon, LinkedInIcon, LogoMark } from "../icons";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 text-sm text-muted sm:flex-row sm:px-8">
        <div className="flex items-center gap-3">
          <LogoMark size={26} />
          <p>
            © 2026 Tanu Saini · Built with Next.js, Three.js &amp; Framer Motion
          </p>
        </div>
        <div className="flex items-center gap-4">
          <a href={socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition-all duration-300 hover:scale-110 hover:text-lav">
            <GitHubIcon size={18} />
          </a>
          <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition-all duration-300 hover:scale-110 hover:text-lav">
            <LinkedInIcon size={17} />
          </a>
          <a href={socials.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode" className="transition-all duration-300 hover:scale-110 hover:text-lav">
            <LeetCodeIcon size={17} />
          </a>
          <a href="#top" className="link-underline font-mono text-xs">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
