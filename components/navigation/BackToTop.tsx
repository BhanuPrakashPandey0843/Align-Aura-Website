"use client";

import * as React from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

// Small, self-contained scroll-to-top control for the footer bottom bar.
// Kept as its own client component so `Footer` itself can stay a plain
// Server Component.
export function BackToTop({ className }: { className?: string }) {
  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back to top"
      className={cn(
        "group flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-light hover:text-primary-light hover:shadow-[var(--shadow-glow-aqua)]",
        className
      )}
    >
      <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden />
    </button>
  );
}
