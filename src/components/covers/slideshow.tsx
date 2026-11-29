"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useStillMotion } from "@/lib/motion";

/** Crossfading image slideshow (2.5s per slide); pauses off-screen and with reduced motion. */
export default function Slideshow({ images, alt, sizes }: { images: string[]; alt: string; sizes: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useStillMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || still || images.length < 2) return;
    let id: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(id);
      if (e.isIntersecting) id = setInterval(() => setI((v) => (v + 1) % images.length), 2500);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(id);
    };
  }, [images.length, still]);

  return (
    <div ref={ref} className="absolute inset-0">
      {images.map((src, k) => (
        <Image
          key={src}
          src={src}
          alt={`${alt} (${k + 1} of ${images.length})`}
          fill
          sizes={sizes}
          className={`object-cover transition-opacity duration-700 ease-out ${k === i ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="absolute bottom-3 right-3 flex gap-1" aria-hidden>
        {images.map((src, k) => (
          <span key={src} className={`h-1 rounded-full transition-all duration-300 ${k === i ? "w-4 bg-lav" : "w-1.5 bg-foreground/40"}`} />
        ))}
      </div>
    </div>
  );
}
