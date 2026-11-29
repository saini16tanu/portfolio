// Generates keycap logos, tech-chip logos and project covers.
// usage: node scripts/make-assets.mjs
import { mkdir, writeFile } from "node:fs/promises";
import * as si from "simple-icons";
import sharp from "sharp";

const svg = (icon, fill) =>
  `<svg width="512" height="512" fill="${fill}" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>${icon.title}</title><path d="${icon.path}"/></svg>`;

// 1) keycap + skill-grid logos (white)
const KEYS = {
  cpp: si.siCplusplus, c: si.siC, js: si.siJavascript, ts: si.siTypescript, python: si.siPython,
  java: si.siOpenjdk, react: si.siReact, nextjs: si.siNextdotjs, tailwind: si.siTailwindcss, nodejs: si.siNodedotjs,
  express: si.siExpress, mongodb: si.siMongodb, fastapi: si.siFastapi, langchain: si.siLangchain, git: si.siGit,
  github: si.siGithub, linux: si.siLinux, vercel: si.siVercel, threejs: si.siThreedotjs, godot: si.siGodotengine,
};
await mkdir("public/assets/keyboard/logos", { recursive: true });
for (const [name, icon] of Object.entries(KEYS)) {
  await writeFile(`public/assets/keyboard/logos/${name}.svg`, svg(icon, "#ffffff"));
}

// 2) mono logos for project tech chips (masked, so the colour does not matter)
const CHIPS = {
  "cplusplus-mono.svg": si.siCplusplus, "godot-mono.svg": si.siGodotengine, "raylib-mono.svg": si.siRaylib,
  "fastapi-mono.svg": si.siFastapi, "langchain-mono.svg": si.siLangchain, "gemini-mono.svg": si.siGooglegemini,
  "claude-mono.svg": si.siClaude, "jwt-mono.svg": si.siJsonwebtokens, "vite-mono.svg": si.siVite,
  "reactrouter-mono.svg": si.siReactrouter, "html5-mono.svg": si.siHtml5, "css-mono.svg": si.siCss,
  "render-mono.svg": si.siRender, "threejs-mono.svg": si.siThreedotjs,
};
for (const [file, icon] of Object.entries(CHIPS)) await writeFile(`public/assets/logos/${file}`, svg(icon, "#000000"));

// 3) dark project covers in the site palette
const cover = (title, subtitle, art) => `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
  <defs>
    <radialGradient id="a" cx="25%" cy="20%" r="70%"><stop offset="0" stop-color="#8c2f55" stop-opacity=".55"/><stop offset="1" stop-color="#0c0a0e" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx="85%" cy="90%" r="60%"><stop offset="0" stop-color="#b9a6ff" stop-opacity=".28"/><stop offset="1" stop-color="#0c0a0e" stop-opacity="0"/></radialGradient>
    <linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#b9a6ff"/><stop offset="1" stop-color="#ffb59e"/></linearGradient>
    <pattern id="p" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#efeaf2" stroke-opacity=".05"/></pattern>
  </defs>
  <rect width="1200" height="800" fill="#0c0a0e"/><rect width="1200" height="800" fill="url(#p)"/>
  <rect width="1200" height="800" fill="url(#a)"/><rect width="1200" height="800" fill="url(#b)"/>
  ${art}
  <!-- title is shown by the card itself; keep "${title} · ${subtitle}" out of the art -->
</svg>`;

const bars = [180, 110, 250, 150, 300, 210, 130]
  .map((h, i) => `<rect x="${640 + i * 62}" y="${470 - h}" width="40" height="${h}" rx="6" fill="url(#g)" opacity="${0.55 + i * 0.06}"/>`)
  .join("");
const gauge = `<path d="M150 360 A130 130 0 0 1 410 360" fill="none" stroke="#2a2230" stroke-width="26" stroke-linecap="round"/>
  <path d="M150 360 A130 130 0 0 1 370 268" fill="none" stroke="#b9a6ff" stroke-width="26" stroke-linecap="round"/>
  `;

const days = Array.from({ length: 35 }, (_, d) => {
  const x = 560 + (d % 7) * 82, y = 120 + Math.floor(d / 7) * 70;
  const ok = [3, 4, 10, 11, 12, 19, 24, 25].includes(d), wait = [26, 31].includes(d);
  const fill = ok ? "#b9a6ff" : "none", stroke = ok ? "#b9a6ff" : wait ? "#ffb59e" : "#2a2230";
  return `<rect x="${x}" y="${y}" width="66" height="54" rx="10" fill="${fill}" fill-opacity="${ok ? 0.25 : 0}" stroke="${stroke}" stroke-width="3" ${wait ? 'stroke-dasharray="8 7"' : ""}/>` +
    (ok ? `<path d="M${x + 22} ${y + 28} l9 9 l16 -18" fill="none" stroke="#b9a6ff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` : "");
}).join("");

await mkdir("public/projects", { recursive: true });
await sharp(Buffer.from(cover("PaperPulse", "AI exam paper analyzer", bars + gauge))).webp({ quality: 88 }).toFile("public/projects/paperpulse.webp");
await sharp(Buffer.from(cover("LeaveDesk", "employee leave management", days))).webp({ quality: 88 }).toFile("public/projects/leavedesk.webp");
console.log("assets done");
