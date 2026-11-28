/**
 * All site content lives here. Edit text, links and lists in this file;
 * the components read from it, so you rarely need to touch them.
 */

export const site = {
  url: "https://tanusaini.online",
  name: "Tanu Saini",
  title: "Tanu Saini · Full-Stack & AI Developer",
  description:
    "Tanu Saini is a B.Tech CSE (AI & ML) student and Full-Stack & AI developer who builds AI-powered web apps (RAG, LLM APIs, MERN, Next.js) and contributes to open source (stdlib-js).",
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
    "Portfolio",
  ],
  resume: "/Tanu_Saini_Resume.pdf",
};

export const profile = {
  name: "Tanu Saini",
  firstName: "Tanu",
  role: "Full-Stack & AI Developer · Open Source Contributor",
  greeting: "Hi, I'm Tanu Saini ✦",
  // Words wrapped in the `highlight` range get the gradient treatment.
  headline: ["I", "build", "AI-powered", "web", "apps", "that", "solve", "real", "problems", "—", "and", "prove", "it."],
  highlight: [2, 4], // inclusive index range: "AI-powered web apps"
  intro:
    "B.Tech CSE (AI & ML) student at Mirai School of Technology (AKTU). I ship full-stack products with RAG and LLM APIs, and I contribute to open source.",
  availability: "Open to SWE & Full-Stack internships",
  location: "Delhi NCR, India (from Hapur, UP)",
  education: "B.Tech CSE (AI & ML) · Mirai School of Technology (AKTU) · 2025–2029",
  email: "saini16tanu@gmail.com",
  avatar: "/avatar.jpg",
};

export const socials = {
  github: "https://github.com/saini16tanu",
  linkedin: "https://www.linkedin.com/in/itstanusaini",
  leetcode: "https://leetcode.com/u/saini16tanu",
  email: `mailto:${profile.email}`,
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Open Source", href: "#open-source" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  paragraphs: [
    "I started with C++ and data structures, and I still solve problems on LeetCode every week. That habit taught me to break a problem down before I write a single line of code.",
    "Then I moved to full-stack development: React and Next.js on the front, Node, Express and FastAPI on the back. Today I mostly build AI apps: RAG chatbots that answer only from your PDF with page citations, and tools that use LLM APIs with checks you can measure.",
    "I also contribute to open source. I have merged PRs in stdlib-js, a large numerical library for JavaScript, and I am preparing for the LFX Mentorship with CNCF Headlamp, a Kubernetes web UI.",
  ],
};

export type Stat = {
  value?: number; // animated count-up number
  display?: string; // or plain text instead of a number
  prefix?: string;
  suffix?: string;
  label: string;
  sub: string;
  href?: string;
  linkLabel?: string;
};

export const stats: Stat[] = [
  {
    value: 5,
    label: "Merged PRs",
    sub: "in stdlib-js/stdlib",
    href: "https://github.com/stdlib-js/stdlib/pulls?q=is%3Apr+author%3Asaini16tanu+is%3Amerged",
    linkLabel: "See PRs",
  },
  {
    value: 175,
    suffix: "+",
    label: "LeetCode problems",
    sub: "solved in C++",
    href: "https://leetcode.com/u/saini16tanu",
    linkLabel: "Profile",
  },
  {
    value: 15,
    prefix: "Top ",
    suffix: "K",
    label: "Google BigCode 2026",
    sub: "rank in India",
  },
  {
    display: "TL",
    label: "Fork&Spoon",
    sub: "Team Lead of a 4-member college team",
  },
];

export type ProjectCategory = "AI-ML" | "Full Stack" | "Web";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  highlights?: string[];
  tags: string[];
  categories: ProjectCategory[];
  repo: string;
  live?: string;
  image?: string; // path in /public; if missing a gradient cover is shown
  icon: "chart" | "orbit" | "calendar" | "cell" | "game" | "brush" | "mood" | "portal";
  accent: [string, string];
};

export const featuredProjects: Project[] = [
  {
    slug: "paperpulse",
    title: "PaperPulse",
    tagline: "AI question paper analyzer",
    problem:
      "Students hunt for “important questions” in random PDFs that never say why a topic matters and are never checked against real exams.",
    solution:
      "PaperPulse reads past AKTU papers, tags every question with Claude, ranks topics for the next exam, and backtests itself so you can see how accurate it was.",
    highlights: [
      "Backtesting: hides one year, predicts it from older papers, reports precision & recall vs a random baseline",
      "Weighted topic scoring (frequency, recency, marks) over 38 fixed syllabus topics",
    ],
    tags: ["React", "Node.js", "Express", "MongoDB", "Claude API", "Recharts"],
    categories: ["AI-ML", "Full Stack"],
    repo: "https://github.com/saini16tanu/paperpulse",
    icon: "chart",
    accent: ["#b9a6ff", "#ffb59e"],
  },
  {
    slug: "multiverse-rag",
    title: "Multiverse RAG",
    tagline: "Chat with any PDF",
    problem: "General chatbots make up answers and can't tell you where in your document an answer came from.",
    solution:
      "Upload a PDF and the bot answers only from it, with page citations, follow-up question rewriting and a live pipeline tracker, behind a cinematic scroll intro.",
    highlights: [
      "Recursive chunking (800 / 120 overlap) → MiniLM embeddings → Chroma → Gemini",
      "238-frame canvas scroll story in Next.js",
    ],
    tags: ["FastAPI", "LangChain", "ChromaDB", "Gemini", "Next.js", "Framer Motion"],
    categories: ["AI-ML", "Full Stack"],
    repo: "https://github.com/saini16tanu/multiverse-rag",
    image: "/projects/multiverse-rag.png",
    icon: "portal",
    accent: ["#b9a6ff", "#7ee8c7"],
  },
  {
    slug: "leavedesk",
    title: "LeaveDesk",
    tagline: "Employee leave management",
    problem: "Leave requests over chat and spreadsheets get lost, overlap, and balances drift out of sync.",
    solution:
      "A MERN app where employees apply for leave and managers approve or reject, with balances always calculated from approved leaves and every rule checked on the backend.",
    highlights: ["JWT auth with employee & admin roles", "Overlap, quota and date rules enforced server-side"],
    tags: ["MongoDB", "Express", "React", "Node.js", "JWT"],
    categories: ["Full Stack", "Web"],
    repo: "https://github.com/saini16tanu/leave-management",
    live: "https://leavedesk-ashen.vercel.app",
    image: "/projects/leave-management.jpg",
    icon: "calendar",
    accent: ["#7ee8c7", "#b9a6ff"],
  },
  {
    slug: "micro-world-rag",
    title: "Micro World RAG",
    tagline: "Every document is a living cell",
    problem: "RAG demos feel like plain forms, so people don't understand how the chatbot reaches its answer.",
    solution:
      "A PDF chatbot with page-cited answers, wrapped in a 3D-feeling amoeba scroll story that explains each RAG step before you start chatting.",
    highlights: ["Source chips with hover snippets", "CSS + Framer Motion 3D feel, respects reduced motion"],
    tags: ["Next.js", "TypeScript", "FastAPI", "LangChain", "ChromaDB", "Gemini"],
    categories: ["AI-ML", "Web"],
    repo: "https://github.com/saini16tanu/micro-world-rag",
    image: "/projects/micro-world-rag.png",
    icon: "cell",
    accent: ["#ffb59e", "#7ee8c7"],
  },
];

export const moreProjects: Project[] = [
  {
    slug: "echoframe",
    title: "EchoFrame",
    tagline: "Neon Drift Arena",
    problem: "",
    solution: "A neon survival drifting game on the Canvas API with particle effects, collisions and rising difficulty.",
    tags: ["JavaScript", "Canvas API"],
    categories: ["Web"],
    repo: "https://github.com/saini16tanu/EchoFrame",
    live: "https://echo-frame-rose.vercel.app",
    image: "/projects/echoframe.jpg",
    icon: "game",
    accent: ["#b9a6ff", "#ffb59e"],
  },
  {
    slug: "liquid-ink",
    title: "LIQUID INK",
    tagline: "Fluid drawing app",
    problem: "",
    solution: "An experimental drawing canvas with liquid ink, glow trails and smooth brush motion.",
    tags: ["JavaScript", "Canvas API"],
    categories: ["Web"],
    repo: "https://github.com/saini16tanu/LIQUID-INK",
    live: "https://liquid-ink.vercel.app",
    image: "/projects/liquid-ink.jpg",
    icon: "brush",
    accent: ["#7ee8c7", "#b9a6ff"],
  },
  {
    slug: "moodscape",
    title: "MoodScape",
    tagline: "Animated mood journal",
    problem: "",
    solution: "A mood journal with animated backgrounds that change with your mood, saved in localStorage.",
    tags: ["JavaScript", "Canvas API", "localStorage"],
    categories: ["Web"],
    repo: "https://github.com/saini16tanu/MoodScape",
    live: "https://mood-scape-teal.vercel.app",
    image: "/projects/moodscape.jpg",
    icon: "mood",
    accent: ["#ffb59e", "#b9a6ff"],
  },
  {
    slug: "rick-and-morty",
    title: "Rick & Morty Explorer",
    tagline: "React API explorer",
    problem: "",
    solution: "Browse, search and filter characters from the Rick and Morty API, with detail pages and a 404 route.",
    tags: ["React", "React Router", "Vite", "REST API"],
    categories: ["Web"],
    repo: "https://github.com/saini16tanu/ps4-rick-and-morty-explorer",
    live: "https://ps4-rick-and-morty-explorer.vercel.app",
    image: "/projects/rick-and-morty.jpg",
    icon: "orbit",
    accent: ["#7ee8c7", "#ffb59e"],
  },
];

export const openSource = {
  current: "LFX Mentorship prep — CNCF Headlamp",
  currentHref: "https://github.com/headlamp-k8s/headlamp",
  summary:
    "I contribute documentation and doctest fixes to stdlib, the fundamental numerical library for JavaScript and TypeScript.",
  prs: [
    {
      repo: "stdlib-js/stdlib",
      number: 16906,
      title: "docs: improve doctests for ndarray instances in `ndarray/base/from-scalar`",
      date: "2026-11-27",
    },
    {
      repo: "stdlib-js/stdlib",
      number: 16905,
      title: "docs: improve doctests for ndarray instances in `ndarray/count-if`",
      date: "2026-11-27",
    },
    {
      repo: "stdlib-js/stdlib",
      number: 16862,
      title: "docs: improve doctests for ndarray instances in `ndarray/count-truthy`",
      date: "2026-11-27",
    },
    {
      repo: "stdlib-js/stdlib",
      number: 16861,
      title: "docs: improve doctests for ndarray instances in `ndarray/any`",
      date: "2026-11-27",
    },
    {
      repo: "stdlib-js/stdlib",
      number: 16860,
      title: "docs: show complex return value in one line in `math/base/special/cceiln` README",
      date: "2026-11-27",
    },
  ],
  githubUser: "saini16tanu",
};

export type SkillGroup = {
  title: string;
  icon: "code" | "layout" | "server" | "brain" | "wrench";
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  { title: "Languages", icon: "code", skills: ["C++", "JavaScript", "TypeScript", "Python", "Java", "C"] },
  {
    title: "Frontend",
    icon: "layout",
    skills: ["React", "Next.js", "Tailwind CSS", "Three.js / R3F", "Framer Motion"],
  },
  { title: "Backend", icon: "server", skills: ["Node.js", "Express", "FastAPI", "REST APIs", "MongoDB"] },
  {
    title: "AI / ML",
    icon: "brain",
    skills: ["RAG", "LangChain", "ChromaDB", "Embeddings", "Gemini API", "Claude API", "Pandas", "NumPy"],
  },
  {
    title: "Tools & Cloud",
    icon: "wrench",
    skills: ["Git", "GitHub", "GitHub Actions", "Vercel", "Postman", "Linux"],
  },
];

export const learning = ["Kubernetes", "Dynamic Programming", "TypeScript deep dive"];

export type TimelineItem = {
  title: string;
  org: string;
  period: string;
  points: string[];
  kind: "education" | "leadership" | "opensource" | "award";
  href?: string;
};

export const timeline: TimelineItem[] = [
  {
    title: "Open Source Contributor",
    org: "stdlib-js",
    period: "Nov 2026 – Present",
    points: [
      "5 merged PRs improving ndarray doctests and README examples",
      "Preparing for LFX Mentorship with CNCF Headlamp",
    ],
    kind: "opensource",
    href: "https://github.com/stdlib-js/stdlib/pulls?q=is%3Apr+author%3Asaini16tanu+is%3Amerged",
  },
  {
    title: "Team Lead",
    org: "Fork&Spoon · 4-member college team",
    period: "Current",
    points: ["Set weekly goals for the team: open-source PRs, hackathons and internship applications"],
    kind: "leadership",
  },
  {
    title: "Google BigCode 2026",
    org: "Top 15,000 in India",
    period: "2026",
    points: ["Ranked in the top 15,000 participants in India"],
    kind: "award",
  },
  {
    title: "B.Tech CSE (AI & ML)",
    org: "Mirai School of Technology (AKTU)",
    period: "2025 – 2029",
    points: ["Specialisation in Artificial Intelligence & Machine Learning", "Delhi NCR"],
    kind: "education",
  },
];

export const contact = {
  heading: "Let's build something together.",
  text: "I'm looking for SWE and Full-Stack internships. If you have a role, a project or just a question, my inbox is open.",
};
