/** Problems solved: "275+" until the live total reaches 280, then rounded down to 10 (283 → "280+"). */
export const solvedLabel = (live: number) => (live >= 280 ? Math.floor(live / 10) * 10 : 275);
/** Merged PRs (all repos): rounded down to the nearest 5 (13 → "10+"). */
export const prLabel = (live: number) => Math.floor(live / 5) * 5;
/**
 * PRs to repos owned by these accounts are never shown or counted
 * (college assignment repos and my own repos). Add or remove names here.
 */
export const excludedOwners = ["anjalimishra-0007", "vikas0799", "saini16tanu"];
/** GitHub search for my real open-source PRs (merged, excluded owners left out). */
export const MERGED_PRS_QUERY = `author:saini16tanu is:pr is:merged ${excludedOwners.map((o) => `-user:${o}`).join(" ")}`;
export const MERGED_PRS_URL = `https://github.com/search?q=${encodeURIComponent(MERGED_PRS_QUERY)}&type=pullrequests`;

/**
 * All site content lives here. Edit text, links and lists in this file;
 * the components read from it.
 */

export const site = {
  url: "https://tanusaini.online",
  name: "Tanu Saini",
  title: "Tanu Saini · Full-Stack & AI Developer",
  description:
    "Tanu Saini is a B.Tech CSE (AI & ML) student who builds full-stack web apps and RAG tools, and contributes to open source (10 merged PRs to stdlib-js).",
  keywords: [
    "Tanu Saini",
    "Full-Stack Developer",
    "AI Developer",
    "RAG",
    "Next.js",
    "MERN",
    "Open Source",
    "stdlib",
    "Software Engineering Intern",
  ],
  resume: "/Tanu_Saini_Resume.pdf",
};

export const profile = {
  name: "Tanu Saini",
  role: "Full-Stack & AI Developer · Open Source Contributor",
  hello: "> hello, I'm",
  typing: ["building PaperPulse", "making SHUNYA, a 3D game", "shipping PRs to stdlib-js", "solving DSA in C++"],
  availability: "Open to SWE / Full-Stack internships",
  location: "Delhi NCR, India",
  email: "saini16tanu@gmail.com",
  photo: "/tanu.png",
};

export const socials = {
  github: "https://github.com/saini16tanu",
  linkedin: "https://linkedin.com/in/itstanusaini",
  leetcode: "https://leetcode.com/u/Sai_nu/",
  email: `mailto:${profile.email}`,
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Coding", href: "#coding" },
  { label: "Projects", href: "#projects" },
  { label: "Open Source", href: "#open-source" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const about = [
  "I started with C++ and data structures, and I still solve problems every day. So far that is {solved}+ problems across coding platforms, mostly in C++.",
  "Now I build full-stack apps with React, Node.js and MongoDB, and AI tools with RAG: LangChain, Chroma, Gemini and the Claude API. I like projects where the result can be checked, like PaperPulse, which measures its own predictions against real exam papers.",
  "I contribute to open source too. I have {prs}+ merged PRs, most of them in stdlib-js, and I'm preparing for the LFX Mentorship with CNCF Headlamp. Outside web dev, I'm building SHUNYA, a 3D game in Godot.",
];

export type Stat = {
  value: number;
  key?: "solved" | "prs"; // filled in from the live data
  prefix?: string;
  suffix?: string;
  label: string;
  href?: string;
};

export const stats: Stat[] = [
  { value: 0, key: "prs", suffix: "+", label: "merged PRs", href: "https://github.com/search?q=author%3Asaini16tanu+is%3Apr+is%3Amerged&type=pullrequests" },
  { value: 0, key: "solved", suffix: "+", label: "problems solved", href: "https://leetcode.com/u/Sai_nu/" },
  { value: 15, prefix: "Top ", suffix: "K", label: "Google BigCode 2026" },
  { value: 15, prefix: "Top ", label: "InOut Hacks 2026 · of 1,300+" },
];

export type ProjectCategory = "AI-ML" | "Full Stack" | "Game Dev";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  badge: string;
  problem: string;
  bullets: string[];
  tags: string[];
  categories: ProjectCategory[];
  repo?: string;
  live?: string;
  demo?: string;
  comingSoon?: boolean;
  image?: string;
  video?: string;
  images?: string[];
  cover?: "tesseract" | "calendar" | "paperpulse" | "rag";
};

export const featuredProjects: Project[] = [
  {
    slug: "paperpulse",
    title: "PaperPulse",
    subtitle: "AI exam paper analyzer",
    badge: "v1 · active",
    problem: "“Important questions” lists for exams never say why a topic matters, and nobody checks if they were right.",
    bullets: [
      "Backtesting: hides one year's paper, predicts it from older papers, reports precision and recall vs a random baseline",
      "High / Medium / Low topic guide where every topic has a reason, like “appeared in 4 of 4 years”",
      "Claude API tags each question, with a keyword tagger as fallback; Recharts dashboard; unit tests with node --test",
    ],
    tags: ["React", "Node.js", "Express", "MongoDB", "Claude API", "Recharts"],
    categories: ["AI-ML", "Full Stack"],
    repo: "https://github.com/saini16tanu/paperpulse",
    cover: "paperpulse",
  },
  {
    slug: "shunya",
    title: "SHUNYA",
    subtitle: "3D multiverse puzzle-adventure game",
    badge: "godot 4",
    problem: "A game about travelling across alternate universes and dimensions, from 1D to 7D.",
    bullets: [
      "Each dimension has its own culture, puzzles and tasks",
      "First prototyped in C++ on a raylib-based 2D engine",
      "Now rebuilding it in real 3D with Godot 4 and GDScript",
    ],
    tags: ["Godot 4", "GDScript", "C++", "raylib"],
    categories: ["Game Dev"],
    repo: "https://github.com/saini16tanu/SHUNYA",
    images: [
      "/projects/shunya/patang-nagar.webp",
      "/projects/shunya/ira-room.webp",
      "/projects/shunya/chamak-nagar.webp",
      "/projects/shunya/patang-nagar-2d.webp",
    ],
  },
  {
    slug: "leavedesk",
    title: "LeaveDesk",
    subtitle: "Employee leave management",
    badge: "live",
    problem: "Leave requests over chat get lost, overlap, and nobody knows the real balance.",
    bullets: [
      "JWT + bcrypt auth with role-based access for employees and admins",
      "Backend rules: no overlapping leaves, yearly quotas, balance always calculated from approved leaves",
      "Admin dashboard with a per-department chart; frontend on Vercel, API on Render",
    ],
    tags: ["MongoDB", "Express", "React", "Node.js", "JWT"],
    categories: ["Full Stack"],
    repo: "https://github.com/saini16tanu/leave-management",
    live: "https://leavedesk-ashen.vercel.app",
    demo: "https://youtu.be/Y_DX-vE4zNc",
    cover: "calendar",
  },
  {
    slug: "micro-world-rag",
    title: "Micro World RAG",
    subtitle: "Chat with any PDF",
    badge: "v1",
    problem: "Chatbots answer from memory and can't show where in your document the answer came from.",
    bullets: [
      "Answers only from your PDF, with page citations and source chips that show the text",
      "Follow-up questions are rewritten using the last 4 messages; live pipeline tracker from upload to vector DB",
      "Scroll-driven intro that explains each RAG step",
    ],
    tags: ["Next.js", "TypeScript", "FastAPI", "LangChain", "Chroma", "Gemini"],
    categories: ["AI-ML", "Full Stack"],
    repo: "https://github.com/saini16tanu/micro-world-rag",
    cover: "rag",
  },
];

export type MiniProject = {
  year: string;
  name: string;
  stack: string[];
  repo: string;
  live?: string;
  category: string;
  line: string;
  icon: "pdf" | "orbit" | "game" | "brush" | "mood";
};

export const moreProjects: MiniProject[] = [
  {
    year: "2026",
    name: "AskPDF-Gemini",
    category: "AI-ML",
    line: "Chat with a PDF from the terminal or a FastAPI endpoint, using Gemini and a local Chroma store.",
    icon: "pdf",
    stack: ["Python", "LangChain", "ChromaDB", "Gemini", "FastAPI", "Three.js"],
    repo: "https://github.com/saini16tanu/AskPDF-Gemini",
  },
  {
    year: "2026",
    name: "Rick and Morty Explorer",
    category: "Web",
    line: "Search, filter and page through characters from the Rick and Morty API.",
    icon: "orbit",
    stack: ["React", "React Router", "Vite"],
    repo: "https://github.com/saini16tanu/ps4-rick-and-morty-explorer",
    live: "https://ps4-rick-and-morty-explorer.vercel.app",
  },
  {
    year: "2026",
    name: "EchoFrame",
    category: "Game",
    line: "A neon drift survival game on the Canvas API with particles and rising difficulty.",
    icon: "game",
    stack: ["JavaScript", "Canvas API"],
    repo: "https://github.com/saini16tanu/EchoFrame",
    live: "https://echo-frame-rose.vercel.app",
  },
  {
    year: "2026",
    name: "LIQUID-INK",
    category: "Web",
    line: "A drawing canvas with liquid ink, glow trails and smooth brush motion.",
    icon: "brush",
    stack: ["JavaScript", "Canvas API"],
    repo: "https://github.com/saini16tanu/LIQUID-INK",
    live: "https://liquid-ink.vercel.app",
  },
  {
    year: "2026",
    name: "MoodScape",
    category: "Web",
    line: "A mood journal with animated backgrounds, saved in localStorage.",
    icon: "mood",
    stack: ["JavaScript", "Canvas API", "localStorage"],
    repo: "https://github.com/saini16tanu/MoodScape",
    live: "https://mood-scape-teal.vercel.app",
  },
];

export const openSource = {
  now: "preparing for LFX Mentorship · CNCF Headlamp",
  nowHref: "https://github.com/headlamp-k8s/headlamp",
  summary: "Docs and doctest fixes in stdlib, a numerical library for JavaScript and TypeScript.",
  githubUser: "saini16tanu",
};

export const skillGroups = [
  { title: "Languages", skills: ["C++", "JavaScript", "TypeScript", "Python", "Java", "C"] },
  { title: "Frontend", skills: ["React", "Next.js", "Tailwind", "Three.js / R3F", "Framer Motion"] },
  { title: "Backend", skills: ["Node.js", "Express", "FastAPI", "REST", "MongoDB"] },
  { title: "AI / ML", skills: ["RAG", "LangChain", "ChromaDB", "Embeddings", "Gemini API", "Claude API", "Pandas", "NumPy"] },
  { title: "Tools", skills: ["Git", "GitHub Actions", "Vercel", "Postman", "Linux"] },
  { title: "Learning now", skills: ["Kubernetes", "Dynamic Programming"] },
];

export type TimelineItem = { title: string; org: string; period: string; note?: string; href?: string };

export const timeline: TimelineItem[] = [
  {
    title: "Open Source Contributor",
    org: "stdlib-js",
    period: "Nov 2026 – now",
    note: "10 merged PRs to stdlib-js.",
    href: "https://github.com/stdlib-js/stdlib/pulls?q=is%3Apr+author%3Asaini16tanu+is%3Amerged",
  },
  {
    title: "Team Lead",
    org: "Fork&Spoon · 4-member college team",
    period: "now",
    note: "Weekly goals for PRs, hackathons and internship applications.",
  },
  { title: "Finalist", org: "InOut Hacks 2026", period: "2026", note: "Top 15 of 1,300+." },
  { title: "Top 15K in India", org: "Google BigCode 2026", period: "2026" },
  { title: "B.Tech CSE (AI & ML)", org: "Mirai School of Technology (AKTU)", period: "2025 – 2029" },
];

/** About bento cards */
export const traits = [
  { icon: "layers", title: "Full-stack builder", text: "React and Next.js on the front, Node, Express and FastAPI behind it. LeaveDesk runs on Vercel and Render." },
  { icon: "binary", title: "Algorithmic thinker", text: "C++ and DSA every day. {solved}+ problems solved across coding platforms." },
  { icon: "sparkles", title: "GenAI explorer", text: "RAG apps with LangChain, Chroma, Gemini and the Claude API, with answers that cite the page." },
  { icon: "gamepad", title: "Game developer", text: "Building SHUNYA in Godot 4: a puzzle-adventure across dimensions, from zero to infinity." },
] as const;
