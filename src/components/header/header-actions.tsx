"use client";

import { Volume2, VolumeX } from "lucide-react";
import { setSoundOn, useSoundOn } from "@/lib/sound";

/** Small header controls: key sound toggle + "Open to internships" badge. */
export default function HeaderActions() {
  const sound = useSoundOn();
  return (
    <div className="ml-auto mr-4 flex items-center gap-2">
      {/* a button, not a link: the header styles pin every <a> to the left */}
      <button
        type="button"
        onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
        className="hidden items-center gap-2 rounded-full border border-border px-3 py-1 text-xs normal-case text-foreground/85 transition-colors hover:border-lav/60 hover:text-foreground sm:flex"
      >
        <span className="relative inline-flex h-2 w-2">
          <span className="absolute inset-0 rounded-full bg-lav/60 motion-safe:animate-ping" />
          <span className="relative h-2 w-2 rounded-full bg-lav" />
        </span>
        Open to internships
      </button>
      <button
        type="button"
        onClick={() => setSoundOn(!sound)}
        aria-pressed={sound}
        aria-label={sound ? "Turn key sounds off" : "Turn key sounds on"}
        title={sound ? "Sound on" : "Sound off"}
        className="grid h-8 w-8 place-items-center rounded-full border border-border text-foreground/80 transition-colors hover:border-lav/60 hover:text-lav"
      >
        {sound ? <Volume2 size={15} /> : <VolumeX size={15} />}
      </button>
    </div>
  );
}
