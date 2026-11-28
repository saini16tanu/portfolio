# Tanu Saini · Portfolio

My personal portfolio: **[tanusaini.online](https://tanusaini.online)**

Full-Stack & AI Developer · Open Source Contributor. B.Tech CSE (AI & ML) at Mirai School of Technology (AKTU).

![Portfolio hero](docs/screenshot.png)

## What's inside

- Hero with a short terminal boot line (`$ whoami`), typing status line, and a photo card with floating 3D logo cubes and mouse tilt
- 3D background: a graph-algorithm visualizer (React Three Fiber) that loops BFS, DFS and Dijkstra over numbered nodes, with a live step ticker in the hero; static when motion is reduced or paused
- Projects with filter tabs (All / AI-ML / Full Stack / Game Dev), cursor-follow spotlight cards, and a tesseract cover for SHUNYA drawn on a 2D canvas
- Open source PR list and a GitHub contribution calendar, skills, experience timeline, contact with copy-to-clipboard
- A small 3D element in every section (CSS 3D + canvas, lazy-mounted and paused off-screen): code cube, project hover objects, git branch graph, draggable skill sphere, timeline helix, paper plane on contact
- Custom arrow cursor with a mono tag badge: `</>`, `{ }` on links, `|` over text (hidden on touch devices)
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
node scripts/make-favicon.mjs  # rebuild favicon.ico from src/app/icon.svg
```

(`make-favicon.mjs` needs the Playwright browser once: `npx playwright install chromium`.)

## Live stats

`src/lib/live.ts` fetches data on the server and caches it for 6 hours (`"use cache"` + `cacheLife`), so the numbers refresh without a redeploy:

- **Problems solved**: LeetCode (GraphQL) + Codeforces (official API) + CodeChef (public profile page), shown as one total. The LeetCode card shows easy/medium/hard, streak and a submission heatmap.
- **Merged PRs**: GitHub search API (`author:saini16tanu is:pr is:merged`). Optional `GITHUB_TOKEN` env var for a higher rate limit.

JSON is also available at `/api/coding` and `/api/prs`. If a source fails, the last known values in `src/data/fallback.ts` are used.

## Contact form

The form sends through [Web3Forms](https://web3forms.com) (free). Copy `.env.example` to `.env.local` and set:

```
NEXT_PUBLIC_WEB3FORMS_KEY=your-access-key
GITHUB_TOKEN=optional-read-only-token
```

On Vercel, add the same variable under Project → Settings → Environment Variables. Without a key, the form opens a pre-filled email instead.

## Edit the content

All text, links, projects, PRs and skills are in one file: [`src/data/portfolio.ts`](src/data/portfolio.ts).

The resume is `public/Tanu_Saini_Resume.pdf` and the photo is `public/tanu.jpg`.

## Project structure

```
src/
├── app/            layout, page, icon.svg, favicon.ico, apple-icon, OG image, sitemap, robots
├── components/
│   ├── sections/   Hero, About, Projects, OpenSource, Skills, Experience, Contact, Footer
│   ├── three/      graph-algorithm scene (lazy-loaded after the page is idle)
│   └── ...         Navbar, Cursor, UI helpers (Section, Card, Button, Reveal)
├── data/           portfolio.ts (all content)
└── lib/            motion helpers (pause toggle, media queries)
```

## Deploy

Deployed on Vercel. CI (GitHub Actions) runs lint, type-check and build on every push and pull request.
