import { Brain, Code2, LayoutTemplate, Server, Sprout, Wrench, type LucideIcon } from "lucide-react";
import {
  siC,
  siClaude,
  siCplusplus,
  siExpress,
  siFastapi,
  siFramer,
  siGit,
  siGithubactions,
  siGooglegemini,
  siJavascript,
  siKubernetes,
  siLangchain,
  siLinux,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siNumpy,
  siOpenjdk,
  siPandas,
  siPostman,
  siPython,
  siReact,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";
import { skillGroups } from "@/data/portfolio";
import { Reveal, Section } from "../ui";

const GROUP_ICON: Record<string, LucideIcon> = {
  Languages: Code2,
  Frontend: LayoutTemplate,
  Backend: Server,
  "AI / ML": Brain,
  Tools: Wrench,
  "Learning now": Sprout,
};

const LOGO: Record<string, SimpleIcon> = {
  "C++": siCplusplus,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  Python: siPython,
  Java: siOpenjdk,
  C: siC,
  React: siReact,
  "Next.js": siNextdotjs,
  Tailwind: siTailwindcss,
  "Three.js / R3F": siThreedotjs,
  "Framer Motion": siFramer,
  "Node.js": siNodedotjs,
  Express: siExpress,
  FastAPI: siFastapi,
  MongoDB: siMongodb,
  LangChain: siLangchain,
  "Gemini API": siGooglegemini,
  "Claude API": siClaude,
  Pandas: siPandas,
  NumPy: siNumpy,
  Git: siGit,
  "GitHub Actions": siGithubactions,
  Vercel: siVercel,
  Postman: siPostman,
  Linux: siLinux,
  Kubernetes: siKubernetes,
};

export default function Skills() {
  return (
    <Section id="skills" index="04" label="skills" title="Skills">
      <div className="overflow-hidden rounded-[12px] border border-line bg-surface/60">
        {skillGroups.map((g, i) => {
          const Icon = GROUP_ICON[g.title] ?? Code2;
          const learning = g.title === "Learning now";
          return (
            <Reveal key={g.title} delay={i * 0.05}>
              <div className="group grid gap-3 border-b border-line/70 px-5 py-4 transition-colors duration-200 hover:bg-bg/60 sm:grid-cols-[170px_1fr] sm:items-center">
                <h3 className="flex items-center gap-2.5 font-mono text-[13px] text-muted transition-colors group-hover:text-fg">
                  <span className="grid h-7 w-7 place-items-center rounded-[8px] border border-line bg-bg/70 text-accent transition-colors group-hover:text-peach">
                    <Icon size={14} />
                  </span>
                  {g.title.toLowerCase()}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {g.skills.map((s) => {
                    const logo = LOGO[s];
                    return (
                      <li
                        key={s}
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[12px] transition-[transform,border-color,color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-peach/60 hover:text-fg hover:shadow-[0_6px_16px_-8px_rgba(255,181,158,0.5)] ${
                          learning ? "border-dashed border-line text-muted" : "border-line bg-bg/60 text-fg/85"
                        }`}
                      >
                        {logo && (
                          <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden className="opacity-80">
                            <path d={logo.path} />
                          </svg>
                        )}
                        {s}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
