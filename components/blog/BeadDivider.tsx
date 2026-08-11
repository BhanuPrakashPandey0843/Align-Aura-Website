"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

// A quiet rudraksha-inspired divider — a thin gold-to-transparent line
// threaded through a small row of graduated beads. Modern sacred-geometry
// rather than literal prayer beads: minimal, low-opacity, easy to miss
// unless you're looking closely. Reveals with a slow horizontal scale-in
// rather than a plain fade, so it reads as "unspooling" into place.
export function BeadDivider({ className, delay = 0 }: { className?: string; delay?: number }) {
  const sizes = [2, 3, 4, 5, 4, 3, 2];

  return (
    <motion.div
      aria-hidden
      className={cn("relative flex h-4 items-center justify-center gap-3", className)}
      style={{ transformOrigin: "center" }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: { opacity: 0, scaleX: 0.35 },
        visible: { opacity: 1, scaleX: 1 },
      }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="absolute left-1/2 top-1/2 h-px w-full max-w-[220px] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-border-strong to-transparent" />
      {sizes.map((size, i) => (
        <span
          key={i}
          aria-hidden
          className={cn("relative rounded-full", i === 3 ? "bg-accent/70" : "bg-primary/35")}
          style={{ width: size, height: size }}
        />
      ))}
    </motion.div>
  );
}
