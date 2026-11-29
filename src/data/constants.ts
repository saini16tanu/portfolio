// Order = keycap layout: 4 rows of 5.
export enum SkillNames {
  CPP = "cpp",
  C = "c",
  JS = "js",
  TS = "ts",
  PYTHON = "python",
  JAVA = "java",
  REACT = "react",
  NEXTJS = "nextjs",
  TAILWIND = "tailwind",
  NODEJS = "nodejs",
  EXPRESS = "express",
  MONGODB = "mongodb",
  FASTAPI = "fastapi",
  LANGCHAIN = "langchain",
  GIT = "git",
  GITHUB = "github",
  LINUX = "linux",
  VERCEL = "vercel",
  THREEJS = "threejs",
  GODOT = "godot",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  /** accent used for hover glows in the HTML skill grid */
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.CPP]: {
    id: 1,
    name: "cpp",
    label: "C++",
    shortDescription: "My first language. I use it every day for DSA.",
    color: "#b9a6ff",
    icon: "/assets/keyboard/logos/cpp.svg",
    keyboardIcon: "/assets/keyboard/logos/cpp.svg",
    keyboardColor: "#2a2230",
  },
  [SkillNames.C]: {
    id: 2,
    name: "c",
    label: "C",
    shortDescription: "Pointers, memory and the basics behind everything.",
    color: "#ffb59e",
    icon: "/assets/keyboard/logos/c.svg",
    keyboardIcon: "/assets/keyboard/logos/c.svg",
    keyboardColor: "#8c2f55",
  },
  [SkillNames.JS]: {
    id: 3,
    name: "js",
    label: "JavaScript",
    shortDescription: "The language of the web. Most of my frontends start here.",
    color: "#b9a6ff",
    icon: "/assets/keyboard/logos/js.svg",
    keyboardIcon: "/assets/keyboard/logos/js.svg",
    keyboardColor: "#5b4b9a",
  },
  [SkillNames.TS]: {
    id: 4,
    name: "ts",
    label: "TypeScript",
    shortDescription: "JavaScript with types. This site is written in it.",
    color: "#ffb59e",
    icon: "/assets/keyboard/logos/ts.svg",
    keyboardIcon: "/assets/keyboard/logos/ts.svg",
    keyboardColor: "#b8705c",
  },
  [SkillNames.PYTHON]: {
    id: 5,
    name: "python",
    label: "Python",
    shortDescription: "FastAPI backends, RAG pipelines, Pandas and NumPy.",
    color: "#b9a6ff",
    icon: "/assets/keyboard/logos/python.svg",
    keyboardIcon: "/assets/keyboard/logos/python.svg",
    keyboardColor: "#3a2a44",
  },
  [SkillNames.JAVA]: {
    id: 6,
    name: "java",
    label: "Java",
    shortDescription: "OOP and college coursework.",
    color: "#ffb59e",
    icon: "/assets/keyboard/logos/java.svg",
    keyboardIcon: "/assets/keyboard/logos/java.svg",
    keyboardColor: "#8c2f55",
  },
  [SkillNames.REACT]: {
    id: 7,
    name: "react",
    label: "React",
    shortDescription: "Components for every frontend I build.",
    color: "#b9a6ff",
    icon: "/assets/keyboard/logos/react.svg",
    keyboardIcon: "/assets/keyboard/logos/react.svg",
    keyboardColor: "#5b4b9a",
  },
  [SkillNames.NEXTJS]: {
    id: 8,
    name: "nextjs",
    label: "Next.js",
    shortDescription: "App Router, server components and API routes.",
    color: "#ffb59e",
    icon: "/assets/keyboard/logos/nextjs.svg",
    keyboardIcon: "/assets/keyboard/logos/nextjs.svg",
    keyboardColor: "#b8705c",
  },
  [SkillNames.TAILWIND]: {
    id: 9,
    name: "tailwind",
    label: "Tailwind",
    shortDescription: "Fast, consistent styling.",
    color: "#b9a6ff",
    icon: "/assets/keyboard/logos/tailwind.svg",
    keyboardIcon: "/assets/keyboard/logos/tailwind.svg",
    keyboardColor: "#3a2a44",
  },
  [SkillNames.NODEJS]: {
    id: 10,
    name: "nodejs",
    label: "Node.js",
    shortDescription: "JavaScript on the server for my MERN apps.",
    color: "#ffb59e",
    icon: "/assets/keyboard/logos/nodejs.svg",
    keyboardIcon: "/assets/keyboard/logos/nodejs.svg",
    keyboardColor: "#2a2230",
  },
  [SkillNames.EXPRESS]: {
    id: 11,
    name: "express",
    label: "Express",
    shortDescription: "REST APIs with auth and validation.",
    color: "#b9a6ff",
    icon: "/assets/keyboard/logos/express.svg",
    keyboardIcon: "/assets/keyboard/logos/express.svg",
    keyboardColor: "#5b4b9a",
  },
  [SkillNames.MONGODB]: {
    id: 12,
    name: "mongodb",
    label: "MongoDB",
    shortDescription: "Database for LeaveDesk and PaperPulse.",
    color: "#ffb59e",
    icon: "/assets/keyboard/logos/mongodb.svg",
    keyboardIcon: "/assets/keyboard/logos/mongodb.svg",
    keyboardColor: "#b8705c",
  },
  [SkillNames.FASTAPI]: {
    id: 13,
    name: "fastapi",
    label: "FastAPI",
    shortDescription: "Python APIs for my RAG apps.",
    color: "#b9a6ff",
    icon: "/assets/keyboard/logos/fastapi.svg",
    keyboardIcon: "/assets/keyboard/logos/fastapi.svg",
    keyboardColor: "#3a2a44",
  },
  [SkillNames.LANGCHAIN]: {
    id: 14,
    name: "langchain",
    label: "LangChain",
    shortDescription: "Chunking, embeddings and retrieval for RAG.",
    color: "#ffb59e",
    icon: "/assets/keyboard/logos/langchain.svg",
    keyboardIcon: "/assets/keyboard/logos/langchain.svg",
    keyboardColor: "#2a2230",
  },
  [SkillNames.GIT]: {
    id: 15,
    name: "git",
    label: "Git",
    shortDescription: "Small commits and clean branches.",
    color: "#b9a6ff",
    icon: "/assets/keyboard/logos/git.svg",
    keyboardIcon: "/assets/keyboard/logos/git.svg",
    keyboardColor: "#8c2f55",
  },
  [SkillNames.GITHUB]: {
    id: 16,
    name: "github",
    label: "GitHub",
    shortDescription: "Open source PRs, Actions and code review.",
    color: "#ffb59e",
    icon: "/assets/keyboard/logos/github.svg",
    keyboardIcon: "/assets/keyboard/logos/github.svg",
    keyboardColor: "#b8705c",
  },
  [SkillNames.LINUX]: {
    id: 17,
    name: "linux",
    label: "Linux",
    shortDescription: "The terminal is home.",
    color: "#b9a6ff",
    icon: "/assets/keyboard/logos/linux.svg",
    keyboardIcon: "/assets/keyboard/logos/linux.svg",
    keyboardColor: "#3a2a44",
  },
  [SkillNames.VERCEL]: {
    id: 18,
    name: "vercel",
    label: "Vercel",
    shortDescription: "Where my frontends get deployed.",
    color: "#ffb59e",
    icon: "/assets/keyboard/logos/vercel.svg",
    keyboardIcon: "/assets/keyboard/logos/vercel.svg",
    keyboardColor: "#2a2230",
  },
  [SkillNames.THREEJS]: {
    id: 19,
    name: "threejs",
    label: "Three.js",
    shortDescription: "3D on the web, like this keyboard.",
    color: "#b9a6ff",
    icon: "/assets/keyboard/logos/threejs.svg",
    keyboardIcon: "/assets/keyboard/logos/threejs.svg",
    keyboardColor: "#8c2f55",
  },
  [SkillNames.GODOT]: {
    id: 20,
    name: "godot",
    label: "Godot",
    shortDescription: "Engine for SHUNYA, my 3D game.",
    color: "#ffb59e",
    icon: "/assets/keyboard/logos/godot.svg",
    keyboardIcon: "/assets/keyboard/logos/godot.svg",
    keyboardColor: "#5b4b9a",
  },
};

export type Experience = {
  id: number;
  // end "" = no fixed dates (shown as a single label)
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "Nov 2026", end: "Present" }],
    title: "Open Source Contributor",
    company: "stdlib-js",
    description: [
      "10 merged PRs to stdlib-js.",
      "Preparing for the LFX Mentorship with CNCF Headlamp.",
    ],
    skills: [SkillNames.JS, SkillNames.TS, SkillNames.GIT, SkillNames.GITHUB],
  },
  {
    id: 2,
    periods: [{ start: "Current", end: "" }],
    title: "Team Lead",
    company: "Fork&Spoon · 4-member college team",
    description: ["Weekly goals for PRs, hackathons and internship applications."],
    skills: [SkillNames.GIT, SkillNames.GITHUB],
  },
  {
    id: 3,
    periods: [{ start: "2025", end: "2029" }],
    title: "B.Tech CSE (AI & ML)",
    company: "Mirai School of Technology (AKTU) · Delhi NCR",
    description: ["Specialisation in Artificial Intelligence & Machine Learning."],
    skills: [SkillNames.CPP, SkillNames.PYTHON, SkillNames.JAVA, SkillNames.C],
  },
];

export const ACHIEVEMENTS = [
  { title: "Finalist", org: "InOut Hacks 2026", note: "Top 15 of 1,300+." },
  { title: "Top 15K in India", org: "Google BigCode 2026", note: "" },
];
