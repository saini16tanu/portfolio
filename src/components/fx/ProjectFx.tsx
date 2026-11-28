import { Check } from "lucide-react";
import Cube from "./Cube";

/* Small 3D element that tilts into a project cover on hover. */

function Bars() {
  const h = [38, 22, 52, 30, 46];
  return (
    <div className="flex items-end gap-1.5" style={{ transform: "rotateX(-18deg) rotateY(-28deg)", transformStyle: "preserve-3d" }}>
      {h.map((v, i) => (
        <div
          key={i}
          className="relative w-3 origin-bottom scale-y-0 transition-transform duration-500 ease-out group-hover:scale-y-100"
          style={{ height: v, transitionDelay: `${120 + i * 70}ms`, transformStyle: "preserve-3d" }}
        >
          <span className="absolute inset-0 rounded-[2px] bg-gradient-to-t from-wine to-accent" />
          <span className="absolute inset-y-0 left-full w-2 origin-left bg-wine/80" style={{ transform: "rotateY(90deg)" }} />
          <span className="absolute inset-x-0 bottom-full h-2 origin-bottom bg-peach" style={{ transform: "rotateX(-90deg)" }} />
        </div>
      ))}
    </div>
  );
}

function Tesseract() {
  const wire = <span className="block h-full w-full rounded-[2px] border border-accent/80" />;
  const inner = <span className="block h-full w-full rounded-[2px] border border-peach/90" />;
  return (
    <div className="relative grid h-16 w-16 place-items-center" style={{ transformStyle: "preserve-3d" }}>
      <div className="absolute">
        <Cube size={52} duration={7} tilt={-24} radius={2} faceClass="!bg-none !border-0" faces={wire} />
      </div>
      <div className="absolute">
        <Cube size={24} duration={5} tilt={30} radius={2} faceClass="!bg-none !border-0" faces={inner} />
      </div>
    </div>
  );
}

function CalendarFlip() {
  return (
    <div className="relative h-14 w-14" style={{ transformStyle: "preserve-3d", transform: "rotateY(-22deg)" }}>
      <div className="absolute inset-0 overflow-hidden rounded-md border border-line bg-[#141117]">
        <div className="h-3 bg-wine" />
        <div className="grid h-[calc(100%-12px)] place-items-center text-accent">
          <Check size={20} strokeWidth={3} />
        </div>
      </div>
      <div
        className="absolute inset-x-0 top-0 h-full origin-top overflow-hidden rounded-md border border-line bg-[#1d1720]"
        style={{ animation: "page-flip 2.4s ease-in-out infinite alternate", backfaceVisibility: "hidden" }}
      >
        <div className="h-3 bg-wine" />
        <div className="grid h-[calc(100%-12px)] place-items-center font-mono text-lg text-peach">12</div>
      </div>
    </div>
  );
}

function Blob() {
  const page = (rot: string, cls: string) => (
    <div className={`absolute h-8 w-6 rounded-[3px] border border-line bg-[#efeaf2]/90 p-1 ${cls}`} style={{ transform: rot }}>
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="mb-[3px] block h-[2px] rounded bg-[#0c0a0e]/40" />
      ))}
    </div>
  );
  return (
    <div className="relative h-16 w-20" style={{ transformStyle: "preserve-3d" }}>
      <div
        className="absolute left-3 top-2 h-12 w-14 opacity-80"
        style={{ background: "radial-gradient(circle at 35% 35%, #b9a6ff, #8c2f55 70%)", animation: "blob 6s ease-in-out infinite" }}
      />
      <div className="floaty absolute -left-1 top-0" style={{ ["--fdur" as string]: "3s" }}>
        {page("rotate(-14deg) translateZ(20px)", "")}
      </div>
      <div className="floaty absolute right-0 top-6" style={{ ["--fdur" as string]: "4s", ["--delay" as string]: "-1s" }}>
        {page("rotate(12deg) translateZ(30px)", "")}
      </div>
    </div>
  );
}

const FX: Record<string, () => React.JSX.Element> = {
  paperpulse: Bars,
  shunya: Tesseract,
  leavedesk: CalendarFlip,
  "micro-world-rag": Blob,
};

export default function ProjectFx({ slug }: { slug: string }) {
  const El = FX[slug];
  if (!El) return null;
  return (
    <div
      aria-hidden
      className="p3d pointer-events-none absolute bottom-4 left-4 z-10 opacity-0 transition-[opacity,transform] duration-500 ease-out [transform:translateY(14px)_rotateX(55deg)] group-hover:opacity-100 group-hover:[transform:translateY(0)_rotateX(0deg)]"
    >
      <div className="rounded-xl border border-line/80 bg-[#0c0a0e]/80 p-3 backdrop-blur-sm">
        <El />
      </div>
    </div>
  );
}
