"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/common/Container";
import { FadeIn } from "@/components/animations/FadeIn";
import { StarField } from "@/components/common/StarField";
import { cn } from "@/lib/utils";

export interface ShuffleHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}

// Home-page hero: two-column layout with a shuffling grid, same interaction
// as the original design, restyled onto Align Aura's premium-white
// background with brand tokens — and swapped from stock photography to a
// set of hand-drawn Vedic/astrology SVG motifs (zodiac wheel, constellations,
// sacred geometry) so the grid actually reads as this site's subject matter.
export function ShuffleHero({ eyebrow, title, description, children }: ShuffleHeroProps) {
  return (
    <section className="relative overflow-hidden bg-background py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(37,171,142,0.1),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_85%_20%,rgba(156,117,48,0.07),transparent_60%)]"
      />
      <StarField count={40} seed={5} />

      <Container className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <FadeIn className="flex max-w-xl flex-col gap-7">
          {eyebrow && (
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/[0.06] px-4 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-accent">
              <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />
              {eyebrow}
            </span>
          )}
          <h1 className="font-heading text-[36px] leading-[1.18] tracking-wide text-foreground sm:text-[50px] lg:text-[58px]">
            {title}
          </h1>
          {description && (
            <p className="max-w-xl font-sans text-lg leading-[1.75] text-muted-foreground sm:text-[20px]">
              {description}
            </p>
          )}
          {children}
        </FadeIn>

        <ShuffleGrid />
      </Container>
    </section>
  );
}

const shuffle = <T,>(array: T[]) => {
  let currentIndex = array.length;
  let randomIndex: number;

  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }

  return array;
};

/* ============================================================
   Motif icons — line-art SVGs in the site's aqua/gold palette:
   zodiac wheel, individual glyphs, constellations, sacred geometry,
   moon phases, mandala/yantra forms. Each is deterministic (no
   randomness) so there's no hydration mismatch.
   ============================================================ */

function ZodiacWheelIcon() {
  const glyphs = ["♈", "♋", "♎", "♑"];
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <circle cx="50" cy="50" r="34" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
      <circle cx="50" cy="50" r="22" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" opacity="0.6" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (Math.PI / 6) * i;
        const x1 = 50 + Math.cos(angle) * 22;
        const y1 = 50 + Math.sin(angle) * 22;
        const x2 = 50 + Math.cos(angle) * 34;
        const y2 = 50 + Math.sin(angle) * 34;
        return (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1" opacity="0.4" />
        );
      })}
      {glyphs.map((g, i) => {
        const angle = (Math.PI / 2) * i - Math.PI / 2;
        const x = 50 + Math.cos(angle) * 34;
        const y = 50 + Math.sin(angle) * 34;
        return (
          <text
            key={g}
            x={x}
            y={y + 3}
            textAnchor="middle"
            fontSize="9"
            fill="currentColor"
          >
            {g}
          </text>
        );
      })}
      <circle cx="50" cy="50" r="6" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

function GlyphMedallionIcon({ glyph }: { glyph: string }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <circle cx="50" cy="50" r="32" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      <circle cx="50" cy="50" r="26" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="1.5 5" opacity="0.6" />
      <text x="50" y="61" textAnchor="middle" fontSize="34" fill="currentColor">
        {glyph}
      </text>
    </svg>
  );
}

function FlowerOfLifeIcon() {
  const r = 13;
  const centers: [number, number][] = [[50, 50]];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i;
    centers.push([50 + Math.cos(angle) * r, 50 + Math.sin(angle) * r]);
  }
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full">
      {centers.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      ))}
      <circle cx="50" cy="50" r="34" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.25" />
    </svg>
  );
}

function SunMandalaIcon() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full">
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (Math.PI / 8) * i;
        const inner = 16;
        const outer = i % 2 === 0 ? 36 : 28;
        const x1 = 50 + Math.cos(angle) * inner;
        const y1 = 50 + Math.sin(angle) * inner;
        const x2 = 50 + Math.cos(angle) * outer;
        const y2 = 50 + Math.sin(angle) * outer;
        return (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
        );
      })}
      <circle cx="50" cy="50" r="12" fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.85" />
    </svg>
  );
}

function ConstellationIcon({ points }: { points: [number, number][] }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <polyline
        points={points.map((p) => p.join(",")).join(" ")}
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
        opacity="0.5"
      />
      {points.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 2 ? 3 : 2} fill="currentColor" opacity="0.9" />
      ))}
    </svg>
  );
}

function LotusIcon() {
  const petals = 8;
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full">
      {Array.from({ length: petals }).map((_, i) => {
        const angle = (360 / petals) * i;
        return (
          <path
            key={i}
            d="M50 50 C 46 32, 46 20, 50 12 C 54 20, 54 32, 50 50 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.55"
            transform={`rotate(${angle} 50 50)`}
          />
        );
      })}
      <circle cx="50" cy="50" r="5" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

function YantraIcon() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <polygon points="50,20 74,62 26,62" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
      <polygon points="50,80 26,38 74,38" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
      <circle cx="50" cy="50" r="4" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

function MoonPhasesIcon() {
  const phases = [0, 0.25, 0.5, 0.75, 1];
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full">
      {phases.map((p, i) => {
        const cx = 18 + i * 16;
        return (
          <g key={i}>
            <circle cx={cx} cy="50" r="8" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
            <path
              d={`M ${cx} 42 A 8 8 0 0 1 ${cx} 58 A ${8 - p * 16} 8 0 0 0 ${cx} 42`}
              fill="currentColor"
              opacity="0.75"
            />
          </g>
        );
      })}
    </svg>
  );
}

function AuraRingsIcon() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full">
      {[10, 18, 26, 34].map((r, i) => (
        <circle key={i} cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeWidth="1" opacity={0.7 - i * 0.14} />
      ))}
      <circle cx="50" cy="50" r="4" fill="currentColor" opacity="0.9" />
    </svg>
  );
}

function DiyaIcon() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <path
        d="M50 30 C 54 38, 54 44, 50 48 C 46 44, 46 38, 50 30 Z"
        fill="currentColor"
        opacity="0.85"
      />
      <path
        d="M28 58 Q50 76 72 58 Q68 66 50 66 Q32 66 28 58 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        opacity="0.7"
      />
      <ellipse cx="50" cy="58" rx="22" ry="6" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
    </svg>
  );
}

function StarBurstIcon() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <path
        d="M50 14 L57 43 L86 50 L57 57 L50 86 L43 57 L14 50 L43 43 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        opacity="0.65"
      />
      <circle cx="50" cy="50" r="4" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

function SpiralGalaxyIcon() {
  const points: string[] = [];
  for (let t = 0; t < 720; t += 12) {
    const rad = (t * Math.PI) / 180;
    const r = 2 + t / 22;
    points.push(`${50 + Math.cos(rad) * r},${50 + Math.sin(rad) * r}`);
  }
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <polyline points={points.join(" ")} fill="none" stroke="currentColor" strokeWidth="1.1" opacity="0.55" />
      <circle cx="50" cy="50" r="3" fill="currentColor" opacity="0.9" />
    </svg>
  );
}

const TILES: { id: number; tone: "primary" | "accent" | "mint"; render: () => React.ReactNode }[] = [
  { id: 1, tone: "accent", render: () => <ZodiacWheelIcon /> },
  { id: 2, tone: "primary", render: () => <FlowerOfLifeIcon /> },
  { id: 3, tone: "accent", render: () => <GlyphMedallionIcon glyph="♌" /> },
  { id: 4, tone: "primary", render: () => <MoonPhasesIcon /> },
  { id: 5, tone: "accent", render: () => <SunMandalaIcon /> },
  {
    id: 6,
    tone: "primary",
    render: () => (
      <ConstellationIcon
        points={[
          [20, 70],
          [34, 48],
          [50, 52],
          [64, 30],
          [80, 22],
        ]}
      />
    ),
  },
  { id: 7, tone: "accent", render: () => <LotusIcon /> },
  { id: 8, tone: "mint", render: () => <YantraIcon /> },
  { id: 9, tone: "accent", render: () => <GlyphMedallionIcon glyph="♎" /> },
  { id: 10, tone: "primary", render: () => <AuraRingsIcon /> },
  {
    id: 11,
    tone: "mint",
    render: () => (
      <ConstellationIcon
        points={[
          [24, 26],
          [42, 40],
          [50, 62],
          [68, 58],
          [78, 76],
        ]}
      />
    ),
  },
  { id: 12, tone: "accent", render: () => <DiyaIcon /> },
  { id: 13, tone: "primary", render: () => <StarBurstIcon /> },
  { id: 14, tone: "accent", render: () => <GlyphMedallionIcon glyph="♓" /> },
  { id: 15, tone: "mint", render: () => <SpiralGalaxyIcon /> },
  { id: 16, tone: "primary", render: () => <GlyphMedallionIcon glyph="♑" /> },
];

const TONE_CLASSES: Record<(typeof TILES)[number]["tone"], string> = {
  primary: "bg-primary/[0.07] text-primary-light",
  accent: "bg-accent/[0.07] text-accent",
  mint: "bg-mint/[0.09] text-mint",
};

const generateSquares = () =>
  shuffle([...TILES]).map((tile) => (
    <motion.div
      key={tile.id}
      layout
      transition={{ duration: 1.5, type: "spring" }}
      className={cn(
        "flex h-full w-full items-center justify-center rounded-[var(--radius-card)] border border-border p-4 shadow-[var(--shadow-elevated)]",
        TONE_CLASSES[tile.tone]
      )}
    >
      {tile.render()}
    </motion.div>
  ));

const ShuffleGrid = () => {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [squares, setSquares] = useState(generateSquares());

  useEffect(() => {
    shuffleSquares();

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const shuffleSquares = () => {
    setSquares(generateSquares());
    timeoutRef.current = setTimeout(shuffleSquares, 3000);
  };

  return (
    <div className="grid h-[420px] grid-cols-4 grid-rows-4 gap-2 sm:h-[480px]">
      {squares.map((sq) => sq)}
    </div>
  );
};
