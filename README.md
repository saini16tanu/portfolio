# Tanu Saini · Portfolio (v2)

Personal portfolio of Tanu Saini, Full-Stack & AI Developer: [tanusaini.online](https://tanusaini.online)

## What's inside

- Interactive 3D keyboard of my skills (press a key, or hover / tap)
- Projects: PaperPulse, SHUNYA, LeaveDesk, Micro World RAG, plus smaller projects
- Live stats, refreshed every 6 hours without a redeploy: total problems solved and a LeetCode card, merged pull requests from GitHub
- Contact form (Web3Forms), resume download, custom arrow cursor

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck && npm run lint && npm run build
```

Environment variables (see `.env.example`):

- `NEXT_PUBLIC_WEB3FORMS_KEY`: contact form key from web3forms.com (without it the form opens an email)
- `GITHUB_TOKEN`: optional, higher GitHub API rate limit

## Edit content

All my text, projects and links: `src/data/portfolio.ts`. Keyboard skills: `src/data/constants.ts`.
Regenerate keycap logos and project covers: `node scripts/make-assets.mjs`.

## Credits

3D keyboard and layout based on Naresh Khatri's open-source portfolio (github.com/Naresh-Khatri/3d-portfolio, MIT License), rendered with Chibi.
