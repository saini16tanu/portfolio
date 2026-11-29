"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { motion } from "motion/react";

/**
 * Same heading style for every section: a soft fade-in when it scrolls into view,
 * calm off-white text, and one word (`accent`) in a lavender → peach gradient.
 */
export const SectionHeader = ({
  id,
  title,
  accent,
  desc,
  className,
}: {
  id: string;
  title: string;
  accent?: string;
  desc?: string;
  className?: string;
}) => {
  const words = title.split(" ");
  return (
    <motion.div
      className={cn("top-[70px] sticky mb-96", className)}
      initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`#${id}`}>
        <h2 className="text-center font-display text-4xl font-bold tracking-tight text-foreground/90 md:text-6xl">
          {words.map((w, i) => (
            <span key={i} className={w === accent ? "bg-brand bg-clip-text text-transparent" : undefined}>
              {w}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </h2>
      </Link>
      {desc && (
        <p className="mx-auto mt-3 line-clamp-4 max-w-3xl text-center text-base font-normal text-muted-foreground">{desc}</p>
      )}
    </motion.div>
  );
};
