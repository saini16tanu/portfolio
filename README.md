# Tanu Saini · Portfolio

My personal portfolio: **[tanusaini.online](https://tanusaini.online)**

Full-Stack & AI Developer · Open Source Contributor. B.Tech CSE (AI & ML) at Mirai School of Technology (AKTU).

![Portfolio hero](docs/screenshot.png)

## What's inside

- Hero with a short terminal boot line (`$ whoami`), typing status line and photo
- 3D background: a slowly rotating neural network (React Three Fiber) with data pulses moving along the connections; static when motion is reduced or paused
- Projects with filter tabs (All / AI-ML / Full Stack / Game Dev), cursor-follow spotlight cards, and a tesseract cover for SHUNYA drawn on a 2D canvas
- Open source PR list and a GitHub contribution calendar, skills, experience timeline, contact with copy-to-clipboard
- Custom arrow cursor with a small chibi coder sticker that follows it (hidden on touch devices)
- SEO: metadata, Open Graph image, sitemap.xml, robots.txt, JSON-LD Person schema; Vercel Analytics + Speed Insights

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4, Geist + Geist Mono |
| 3D | three.js, @react-three/fiber |
| Motion | Framer Motion, Lenis |
| Other | lucide-react, react-github-calendar, @vercel/analytics, @vercel/speed-insights |

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm run build      # production build
npm run screenshots  # re-capture the LeaveDesk screenshot with Playwright
node scripts/make-favicon.mjs  # rebuild favicon.ico from src/app/icon.svg
```

(`npm run screenshots` needs the browser once: `npx playwright install chromium`.)

## Edit the content

All text, links, projects, PRs and skills are in one file: [`src/data/portfolio.ts`](src/data/portfolio.ts).

The resume is `public/Tanu_Saini_Resume.pdf` and the photo is `public/tanu.jpg`.

## Project structure

```
src/
├── app/            layout, page, icon.svg, favicon.ico, apple-icon, OG image, sitemap, robots
├── components/
│   ├── sections/   Hero, About, Projects, OpenSource, Skills, Experience, Contact, Footer
│   ├── three/      neural network scene (lazy-loaded after the page is idle)
│   └── ...         Navbar, Cursor, UI helpers (Section, Card, Button, Reveal)
├── data/           portfolio.ts (all content)
└── lib/            motion helpers (pause toggle, media queries)
```

## Deploy

Deployed on Vercel. CI (GitHub Actions) runs lint, type-check and build on every push and pull request.
