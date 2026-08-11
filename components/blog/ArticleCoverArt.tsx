import { cn } from "@/lib/utils";
import { StarField } from "@/components/common/StarField";
import { VastuMotif, NumerologyMotif } from "@/components/common/ServiceMotifs";

// The Journal deliberately uses no stock photography — every article gets
// bespoke "cover art" drawn in the same fine-line, low-opacity language as
// the existing ServiceMotifs / ZodiacRing / Constellation components, so
// the blog reads as an extension of the brand rather than a bolt-on. Each
// of the six categories gets its own motif; unmapped categories fall back
// to the Numerology motif.

function AstrologyMotif({ className }: { className?: string }) {
  const symbols = ["♈", "♌", "♐", "♊", "♎", "♒"];
  return (
    <svg aria-hidden viewBox="0 0 400 400" className={cn("overflow-visible", className)} fill="none">
      <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="1" opacity="0.16" />
      <circle cx="200" cy="200" r="112" stroke="currentColor" strokeWidth="1" strokeDasharray="2 8" opacity="0.3" />
      {symbols.map((symbol, i) => {
        const angle = (Math.PI / 3) * i - Math.PI / 2;
        const x = 200 + Math.cos(angle) * 150;
        const y = 200 + Math.sin(angle) * 150;
        return (
          <text
            key={symbol}
            x={x}
            y={y + 6}
            textAnchor="middle"
            fontSize="20"
            fontFamily="var(--font-heading)"
            fill="currentColor"
            opacity="0.55"
          >
            {symbol}
          </text>
        );
      })}
      <circle cx="200" cy="200" r="52" className="text-primary" stroke="currentColor" strokeWidth="1.3" opacity="0.6" />
      <circle cx="200" cy="200" r="8" className="text-primary" fill="currentColor" opacity="0.85" />
      {Array.from({ length: 6 }).map((_, i) => {
        const a1 = (Math.PI / 3) * i - Math.PI / 2;
        const a2 = (Math.PI / 3) * ((i + 2) % 6) - Math.PI / 2;
        return (
          <line
            key={i}
            x1={200 + Math.cos(a1) * 52}
            y1={200 + Math.sin(a1) * 52}
            x2={200 + Math.cos(a2) * 52}
            y2={200 + Math.sin(a2) * 52}
            stroke="currentColor"
            strokeWidth="0.75"
            opacity="0.28"
          />
        );
      })}
    </svg>
  );
}

function EnergyMotif({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 400 400" className={cn("overflow-visible", className)} fill="none">
      <circle cx="200" cy="200" r="160" stroke="currentColor" strokeWidth="1" opacity="0.14" />
      <circle cx="200" cy="200" r="120" stroke="currentColor" strokeWidth="1" opacity="0.22" />
      {Array.from({ length: 20 }).map((_, i) => {
        const angle = (Math.PI / 10) * i;
        const inner = 56;
        const outer = i % 2 === 0 ? 140 : 100;
        return (
          <line
            key={i}
            x1={200 + Math.cos(angle) * inner}
            y1={200 + Math.sin(angle) * inner}
            x2={200 + Math.cos(angle) * outer}
            y2={200 + Math.sin(angle) * outer}
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.4"
          />
        );
      })}
      <circle cx="200" cy="200" r="40" className="text-primary" stroke="currentColor" strokeWidth="1.4" opacity="0.7" />
      <circle cx="200" cy="200" r="10" className="text-primary" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

function SpiritualityMotif({ className }: { className?: string }) {
  const petals = 10;
  return (
    <svg aria-hidden viewBox="0 0 400 400" className={cn("overflow-visible", className)} fill="none">
      <circle cx="200" cy="210" r="150" stroke="currentColor" strokeWidth="1" opacity="0.15" />
      {Array.from({ length: petals }).map((_, i) => {
        const angle = (360 / petals) * i;
        return (
          <path
            key={i}
            d="M200 210 C 187 158, 187 116, 200 74 C 213 116, 213 158, 200 210 Z"
            stroke="currentColor"
            strokeWidth="1.1"
            opacity="0.5"
            transform={`rotate(${angle} 200 210)`}
          />
        );
      })}
      <circle cx="200" cy="210" r="46" className="text-primary" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
      <circle cx="200" cy="210" r="12" className="text-primary" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

function MindfulMotif({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 400 400" className={cn("overflow-visible", className)} fill="none">
      <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="1" opacity="0.15" />
      <circle cx="200" cy="200" r="96" stroke="currentColor" strokeWidth="1" strokeDasharray="1.5 7" opacity="0.32" />
      <path
        d="M120 240 C 120 176, 160 130, 200 130 C 240 130, 280 176, 280 240"
        className="text-primary"
        stroke="currentColor"
        strokeWidth="1.4"
        opacity="0.6"
      />
      <circle cx="200" cy="200" r="6" fill="currentColor" opacity="0.9" />
      {[-46, 0, 46].map((dx, i) => (
        <circle key={i} cx={200 + dx} cy={252} r="3" className="text-accent" fill="currentColor" opacity="0.55" />
      ))}
    </svg>
  );
}

const MOTIFS: Record<string, React.ComponentType<{ className?: string }>> = {
  vastu: VastuMotif,
  numerology: NumerologyMotif,
  astrology: AstrologyMotif,
  "energy-wellness": EnergyMotif,
  spirituality: SpiritualityMotif,
  "mindful-living": MindfulMotif,
};

// Very faint ring of graduated bead-like dots orbiting the placeholder
// motif — a subtle, modernized nod to rudraksha mala spacing rather than
// literal prayer beads. Purely geometric, kept low-opacity throughout.
function BeadRing({ className }: { className?: string }) {
  const beadCount = 18;
  return (
    <svg aria-hidden viewBox="0 0 400 400" className={cn("absolute inset-0", className)} fill="none">
      {Array.from({ length: beadCount }).map((_, i) => {
        const angle = (2 * Math.PI * i) / beadCount;
        const r = 172;
        const x = 200 + Math.cos(angle) * r;
        const y = 200 + Math.sin(angle) * r;
        const isGold = i % 3 === 0;
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={isGold ? 2.6 : 1.4}
            className={isGold ? "text-accent" : "text-primary"}
            fill="currentColor"
            opacity={isGold ? 0.38 : 0.2}
          />
        );
      })}
    </svg>
  );
}

export interface ArticleCoverArtProps {
  categorySlug?: string | null;
  /** Real cover photo, once one has been supplied for this article. When
   * omitted (or null), the bespoke line-art placeholder renders instead —
   * swapping one in later requires no layout changes on the parent. */
  imageUrl?: string | null;
  seed?: number;
  className?: string;
  motifClassName?: string;
}

// Full cover-art panel: soft aqua/gold radial wash (matching Hero /
// AboutPreview treatment), a scattering of stars, and the category motif
// centered on top. `className` sizes the panel; the motif itself scales
// via `motifClassName` (parent components add hover-zoom there).
export function ArticleCoverArt({
  categorySlug,
  imageUrl,
  seed = 7,
  className,
  motifClassName,
}: ArticleCoverArtProps) {
  const Motif = MOTIFS[categorySlug ?? ""] ?? NumerologyMotif;

  // Once a real photo is supplied, use it directly — same rounded/masked
  // frame as the placeholder, plus a quiet brand-tinted wash so imported
  // photography still reads as part of the same editorial system.
  if (imageUrl) {
    return (
      <div className={cn("relative overflow-hidden bg-muted", className)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt=""
          className={cn("h-full w-full object-cover", motifClassName)}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(17,32,29,0)_55%,rgba(17,32,29,0.26)_100%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_20%_10%,rgba(37,171,142,0.1),transparent_60%)]"
        />
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden bg-gradient-to-br from-muted to-border/50", className)}>
      <div
        aria-hidden
        className="animate-cover-drift pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_30%_20%,rgba(37,171,142,0.16),transparent_65%)]"
      />
      <div
        aria-hidden
        className="animate-cover-drift-slow pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_85%_85%,rgba(156,117,48,0.14),transparent_65%)]"
      />
      <StarField count={16} seed={seed} className="opacity-50" />
      <BeadRing className="opacity-80" />
      <div className={cn("absolute inset-0 flex items-center justify-center text-primary/70", motifClassName)}>
        <Motif className="h-[76%] w-[76%]" />
      </div>
    </div>
  );
}
