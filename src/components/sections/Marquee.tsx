const BIG = ["TANU SAINI", "FULL-STACK & AI", "OPEN SOURCE", "GAME DEV"];
const SMALL = ["C++", "REACT", "NEXT.JS", "NODE", "TYPESCRIPT", "PYTHON", "FASTAPI", "MONGODB", "RAG", "LANGCHAIN", "CHROMA", "THREE.JS", "GODOT", "GIT"];

function Row({ items, sep, className, reverse, duration }: { items: string[]; sep: string; className: string; reverse?: boolean; duration: number }) {
  const run = (
    <div className="flex shrink-0 items-center">
      {items.map((t) => (
        <span key={t} className="flex items-center">
          <span className={className}>{t}</span>
          <span className="mx-6 text-peach sm:mx-8">{sep}</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee flex overflow-hidden" style={{ ["--dur" as string]: `${duration}s` }}>
      <div className={`marquee-track flex ${reverse ? "marquee-rev" : ""}`}>
        {run}
        {run}
      </div>
    </div>
  );
}

/** Two ribbons moving in opposite directions. */
export default function Marquee() {
  return (
    <div aria-hidden className="relative -my-2 select-none overflow-hidden border-y border-line/70 bg-bg/40 py-5 backdrop-blur-[2px]">
      <div className="-rotate-[1.2deg]">
        <Row
          items={BIG}
          sep="✦"
          duration={38}
          className="whitespace-nowrap text-4xl font-semibold tracking-[-0.03em] text-transparent [-webkit-text-stroke:1px_rgb(185_166_255/0.55)] sm:text-6xl"
        />
      </div>
      <div className="mt-4 rotate-[0.6deg]">
        <Row items={SMALL} sep="·" duration={30} reverse className="whitespace-nowrap font-mono text-sm tracking-[0.2em] text-muted" />
      </div>
    </div>
  );
}
