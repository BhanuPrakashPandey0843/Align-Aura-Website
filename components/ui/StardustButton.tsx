"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/useMediaQuery";

// Premium "falling stardust" CTA used on the Home service cards and the
// booking form's Continue button. Tiny gold/turquoise particles drift
// down from the button on hover/focus/tap — celestial dust, not
// fireworks. Particles are pure motion.div spans (no canvas, no particle
// library), capped in count, and skipped entirely for
// prefers-reduced-motion so the button stays fully usable without it.

interface Particle {
  id: number;
  x: number;
  delay: number;
  drift: number;
  gold: boolean;
  size: number;
}

let particleSeq = 0;

function useStardust() {
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [particles, setParticles] = React.useState<Particle[]>([]);

  const spawn = React.useCallback(() => {
    if (prefersReducedMotion) return;
    setParticles((prev) => {
      const count = 4 + Math.floor(Math.random() * 3);
      const additions: Particle[] = Array.from({ length: count }).map(() => ({
        id: particleSeq++,
        x: 10 + Math.random() * 80,
        delay: Math.random() * 0.3,
        drift: (Math.random() - 0.5) * 22,
        gold: Math.random() > 0.4,
        size: 2 + Math.random() * 2,
      }));
      // Keep the live particle count small — atmospheric, not a fireworks show.
      return [...prev, ...additions].slice(-18);
    });
  }, [prefersReducedMotion]);

  const remove = React.useCallback((id: number) => {
    setParticles((prev) => prev.filter((particle) => particle.id !== id));
  }, []);

  return { particles, spawn, remove };
}

function StardustOverlay({ particles, onDone }: { particles: Particle[]; onDone: (id: number) => void }) {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 block overflow-visible">
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            className="absolute top-0 block rounded-full"
            style={{
              left: `${particle.x}%`,
              width: particle.size,
              height: particle.size,
              background: particle.gold ? "#f0cd7e" : "#7fe6c9",
              boxShadow: particle.gold
                ? "0 0 7px 1.5px rgba(240,205,126,0.85)"
                : "0 0 7px 1.5px rgba(127,230,201,0.85)",
            }}
            initial={{ y: -6, opacity: 0, x: 0 }}
            animate={{ y: 32, opacity: [0, 1, 1, 0], x: particle.drift }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.05 + Math.random() * 0.3, delay: particle.delay, ease: [0.4, 0, 0.2, 1] }}
            onAnimationComplete={() => onDone(particle.id)}
          />
        ))}
      </AnimatePresence>
    </span>
  );
}

const stardustButtonClasses = cn(
  "group/book relative isolate inline-flex h-12 shrink-0 items-center justify-center gap-2 overflow-visible rounded-[12px] px-7",
  "border border-[rgba(219,169,86,0.55)] bg-[linear-gradient(160deg,#15392f_0%,#0d241f_100%)]",
  "font-sans text-[12.5px] font-semibold uppercase tracking-[0.18em] text-[#f3d999]",
  "ease-premium transition-all duration-300",
  "hover:-translate-y-0.5 hover:border-[rgba(219,169,86,0.9)] hover:text-[#ffe8b0]",
  "hover:shadow-[0_0_0_1px_rgba(219,169,86,0.3),0_14px_30px_-8px_rgba(219,169,86,0.4),0_0_26px_-4px_rgba(63,210,176,0.32)]",
  "active:translate-y-0 active:scale-[0.97]",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dba956] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d241f]"
);

function ShineSweep() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 -translate-x-full rounded-[12px] bg-[linear-gradient(115deg,transparent_35%,rgba(255,255,255,0.18)_50%,transparent_65%)] transition-transform duration-700 ease-out group-hover/book:translate-x-full"
    />
  );
}

export function StardustLinkButton({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const { particles, spawn, remove } = useStardust();
  return (
    <Link
      href={href}
      onMouseEnter={spawn}
      onFocus={spawn}
      onTouchStart={spawn}
      className={cn(stardustButtonClasses, className)}
    >
      <StardustOverlay particles={particles} onDone={remove} />
      <ShineSweep />
      <span className="relative z-10">{children}</span>
    </Link>
  );
}

export interface StardustSubmitButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
}

export const StardustSubmitButton = React.forwardRef<HTMLButtonElement, StardustSubmitButtonProps>(
  ({ children, className, isLoading, disabled, ...props }, ref) => {
    const { particles, spawn, remove } = useStardust();
    return (
      <button
        ref={ref}
        type="submit"
        onMouseEnter={spawn}
        onFocus={spawn}
        onTouchStart={spawn}
        disabled={isLoading || disabled}
        className={cn(stardustButtonClasses, "disabled:cursor-not-allowed disabled:opacity-60", className)}
        {...props}
      >
        <StardustOverlay particles={particles} onDone={remove} />
        <ShineSweep />
        {isLoading && (
          <span
            aria-hidden
            className="relative z-10 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          />
        )}
        <span className="relative z-10">{children}</span>
      </button>
    );
  }
);
StardustSubmitButton.displayName = "StardustSubmitButton";
