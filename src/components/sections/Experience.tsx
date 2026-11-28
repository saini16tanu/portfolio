import { timeline } from "@/data/portfolio";
import Helix from "../fx/Helix";
import LazyFx from "../fx/LazyFx";
import { Reveal, Section } from "../ui";

export default function Experience() {
  return (
    <Section id="experience" index="05" label="experience" title="Experience">
      <div className="grid gap-10 xl:grid-cols-[1fr_260px]">
        <ol className="relative border-l border-line">
          {timeline.map((t, i) => (
            <li key={t.title + t.org} className="relative pb-9 pl-7 last:pb-0">
              <span
                className={`absolute -left-[5px] top-[7px] h-[9px] w-[9px] rounded-full border ${
                  i === 0 ? "border-accent bg-accent" : "border-muted/60 bg-bg"
                }`}
                aria-hidden
              />
              <Reveal delay={i * 0.04}>
                <p className="font-mono text-[12px] text-muted">{t.period}</p>
                <h3 className="mt-1 text-[17px] font-semibold tracking-[-0.01em] text-fg">
                  {t.title} <span className="font-normal text-muted">· {t.org}</span>
                </h3>
                {t.note && <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-fg/75">{t.note}</p>}
                {t.href && (
                  <a
                    href={t.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-u mt-2 inline-block font-mono text-[12px] text-accent"
                  >
                    view PRs ↗
                  </a>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
        <LazyFx className="h-[240px] xl:h-[440px]">
          <Helix labels={["stdlib-js", "Fork&Spoon", "InOut Hacks", "BigCode", "B.Tech"]} />
        </LazyFx>
      </div>
    </Section>
  );
}
