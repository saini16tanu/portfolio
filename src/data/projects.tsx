import SlideShow from "@/components/slide-show";
import ProjectCover from "@/components/covers";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight, ExternalLink, Link2, MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { featuredProjects, type Project as PortfolioProject } from "./portfolio";

// Renders a brand SVG from /public as a monochrome glyph that inherits the
// surrounding text color (the skill dock styles every icon via currentColor),
// so full-color marks like Mistral flatten to match the rest of the set.
const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Code
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
// Brand chips sourced from thesvg CLI mono SVGs in /public/assets/logos,
// rendered via MaskIcon so each one inherits the dock's currentColor.
const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});
const L = (title: string, file: string) => brand(title, file);
/** Tech tag name (from src/data/portfolio.ts) → logo chip. Unknown tags show as text. */
const TAG_LOGOS: Record<string, Skill> = {
  React: L("React", "react-mono.svg"),
  "Node.js": L("Node.js", "nodedotjs-mono.svg"),
  Express: L("Express", "express-mono.svg"),
  MongoDB: L("MongoDB", "mongodb-mono.svg"),
  "Claude API": L("Claude API", "claude-mono.svg"),
  "Godot 4": L("Godot 4", "godot-mono.svg"),
  "C++": L("C++", "cplusplus-mono.svg"),
  raylib: L("raylib", "raylib-mono.svg"),
  JWT: L("JWT", "jwt-mono.svg"),
  "Next.js": L("Next.js", "nextdotjs-mono.svg"),
  TypeScript: L("TypeScript", "typescript-mono.svg"),
  FastAPI: L("FastAPI", "fastapi-mono.svg"),
  LangChain: L("LangChain", "langchain-mono.svg"),
  Gemini: L("Gemini", "gemini-mono.svg"),
  Python: L("Python", "python-mono.svg"),
};
const textChip = (title: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <span className="text-[10px] font-bold leading-none">{title.slice(0, 3)}</span>,
});
const chips = (tags: string[]) => tags.map((t) => TAG_LOGOS[t] ?? textChip(t));

const BACKEND = new Set(["Node.js", "Express", "MongoDB", "FastAPI", "LangChain", "Chroma", "Gemini", "Claude API", "JWT", "Python"]);

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

// still images used only as the card's link preview fallback; cards themselves are animated
const COVERS: Record<string, string> = {
  paperpulse: "/projects/paperpulse.webp",
  leavedesk: "/projects/leavedesk.webp",
  "micro-world-rag": "/projects/paperpulse.webp",
};

/** Built from featuredProjects in src/data/portfolio.ts (single source of truth). */
const projects: Project[] = featuredProjects.map((p: PortfolioProject) => {
  const images = p.images ?? [COVERS[p.slug]];
  return {
    id: p.slug,
    category: p.categories.join(" · "),
    title: p.title,
    src: images[0],
    screenshots: images,
    live: p.live ?? "",
    github: p.repo,
    skills: {
      frontend: chips(p.tags.filter((t) => !BACKEND.has(t))),
      backend: chips(p.tags.filter((t) => BACKEND.has(t))),
    },
    content: (
      <div>
        <TypographyP className="font-mono text-muted-foreground">
          {p.subtitle}. {p.problem}
        </TypographyP>
        <ProjectsLinks live={p.live} repo={p.repo} />
        {p.demo && (
          <Link href={p.demo} target="_blank" className="-mt-4 mb-8 inline-flex items-center gap-1 font-mono text-sm text-primary underline-offset-4 hover:underline">
            Watch the demo video <ArrowUpRight className="h-4 w-4" />
          </Link>
        )}
        <TypographyH3 className="my-4 mt-4">What I built</TypographyH3>
        <ul className="mb-8 list-disc space-y-2 pl-5 font-mono text-sm leading-relaxed">
          {p.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        {p.images ? (
          <SlideShow images={images} />
        ) : (
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border">
            <ProjectCover id={p.slug} />
          </div>
        )}
      </div>
    ),
  };
});
export default projects;
