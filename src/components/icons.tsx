import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };

export function GitHubIcon({ size = 20, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden {...p}>
      <path d="M12 .5C5.73.5.75 5.48.75 11.76c0 4.97 3.22 9.18 7.69 10.67.56.1.77-.24.77-.54v-1.9c-3.13.68-3.79-1.51-3.79-1.51-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.64 1.22 3.28.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.57 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.16a10.7 10.7 0 0 1 5.64 0c2.15-1.46 3.1-1.16 3.1-1.16.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.33-2.64 5.28-5.15 5.56.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.78.54a11.27 11.27 0 0 0 7.68-10.67C23.25 5.48 18.27.5 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon({ size = 20, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden {...p}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function LeetCodeIcon({ size = 20, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden {...p}>
      <path d="M13.48 0a1.37 1.37 0 0 0-.96.44L7.12 6.21l-2.69 2.88a5.27 5.27 0 0 0-1.26 2.09 5.6 5.6 0 0 0-.12 2.24c.12.73.4 1.44.84 2.07.17.25.37.48.59.7l4.33 4.35a5.42 5.42 0 0 0 7.59.06l2.6-2.57a1.37 1.37 0 1 0-1.92-1.95l-2.6 2.56a2.7 2.7 0 0 1-3.76-.03l-4.33-4.35a2.63 2.63 0 0 1-.43-.58 2.56 2.56 0 0 1-.28-1.44c.06-.6.3-1.17.73-1.62l2.6-2.79 4.88-5.21a1.37 1.37 0 0 0-1.01-2.31Zm-2.3 12.08a1.37 1.37 0 1 0 0 2.75h9.43a1.37 1.37 0 1 0 0-2.75Z" />
    </svg>
  );
}

/** Small brand mark, same as the favicon. */
export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden>
      <defs>
        <linearGradient id="lm-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b9a6ff" />
          <stop offset="1" stopColor="#ffb59e" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#lm-g)" />
      <text
        x="31"
        y="42"
        textAnchor="middle"
        fontFamily="var(--font-sora), Arial, sans-serif"
        fontWeight="700"
        fontSize="26"
        fill="#fff"
        letterSpacing="-1"
      >
        TS
      </text>
      <path d="M51 7l1.6 4.4L57 13l-4.4 1.6L51 19l-1.6-4.4L45 13l4.4-1.6z" fill="#fff" />
    </svg>
  );
}
