# Tanu Saini · Portfolio

My personal portfolio: **[tanusaini.online](https://tanusaini.online)**

Full-Stack & AI Developer · Open Source Contributor. B.Tech CSE (AI & ML) at Mirai School of Technology (AKTU).

![Portfolio hero](docs/screenshot.png)

## What's inside

- **Hero** with an interactive iridescent glass torus knot (React Three Fiber) that tilts toward the mouse and glows on hover
- **3D background**: floating glass blobs and a star field with mouse and scroll parallax
- **Projects** with filter tabs (All / AI-ML / Full Stack / Web), 3D tilt cards, image zoom and a glow border that follows the cursor
- **Open source**: merged PRs in `stdlib-js/stdlib` and a GitHub contribution calendar
- **Skills**, **Experience timeline** and a **Contact** form that opens your mail app (no backend)
- Custom cursor (dot + spring ring, ✦ on links, "view" on project images), magnetic buttons, Lenis smooth scroll
- **Pause motion** button + respects `prefers-reduced-motion`; lighter 3D scene on mobile
- SEO: metadata, Open Graph / Twitter image, `sitemap.xml`, `robots.txt`, JSON-LD Person schema
- Vercel Analytics + Speed Insights

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4, `next/font` (Sora, Inter, JetBrains Mono) |
| 3D | three.js, @react-three/fiber, @react-three/drei |
| Motion | Framer Motion, Lenis |
| Icons | lucide-react + custom SVG brand icons |
| Other | react-github-calendar, @vercel/analytics, @vercel/speed-insights |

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
npm run screenshots  # re-capture project screenshots with Playwright
```

(`npm run screenshots` needs the browser once: `npx playwright install chromium`.)

## Edit the content

All text, links, projects, PRs and skills are in one file: [`src/data/portfolio.ts`](src/data/portfolio.ts).

Put the resume at `public/Tanu_Saini_Resume.pdf`.

## Project structure

```
src/
├── app/            layout, page, favicon (icon.svg), apple-icon, OG image, sitemap, robots
├── components/
│   ├── sections/   Hero, About, Projects, OpenSource, Skills, Experience, Contact, Footer
│   ├── three/      3D scene (lazy-loaded after the page is idle)
│   └── ...         Navbar, Cursor, UI helpers (Reveal, Magnetic, TiltCard)
├── data/           portfolio.ts (all content)
└── lib/            motion helpers (pause toggle, media queries)
```

## Deploy

Deployed on Vercel. CI (GitHub Actions) runs lint, type-check and build on every push and pull request.
