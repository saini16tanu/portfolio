import { skillGroups } from "@/data/portfolio";
import LazyFx from "../fx/LazyFx";
import SkillSphere from "../fx/SkillSphere";
import { Reveal, Section } from "../ui";

export default function Skills() {
  return (
    <Section id="skills" index="04" label="skills" title="Skills">
      <div className="grid items-center gap-10 xl:grid-cols-[1fr_340px]">
        <div className="divide-y divide-line/70 border-y border-line/70">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.04}>
              <div className="grid gap-3 py-5 sm:grid-cols-[150px_1fr] sm:items-baseline">
                <h3 className="font-mono text-[13px] text-muted">{g.title.toLowerCase()}</h3>
                <ul className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <li
                      key={s}
                      className={`rounded-md border px-2.5 py-1 font-mono text-[12px] transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-peach/60 hover:text-fg ${
                        g.title === "Learning now" ? "border-dashed border-line text-muted" : "border-line bg-surface/60 text-fg/85"
                      }`}
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <LazyFx className="min-h-[300px]">
          <SkillSphere />
          <p className="mt-1 text-center font-mono text-[11px] text-muted">drag to rotate</p>
        </LazyFx>
      </div>
    </Section>
  );
}
