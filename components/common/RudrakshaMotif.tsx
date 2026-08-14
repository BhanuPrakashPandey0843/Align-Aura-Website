import { cn } from "@/lib/utils";

// Rudraksha-inspired soft-focus glyph — a large seed silhouette with faint
// meridian "mukhi" grooves, rendered as thin line art. Shared between the
// FinalCta section and the legal pages so the same sacred-geometry motif
// recurs quietly across the site rather than each place inventing its own.
export function RudrakshaMotif({ className }: { className?: string }) {
  const grooveCount = 9;
  return (
    <svg aria-hidden viewBox="0 0 400 400" className={cn("text-accent", className)} fill="none">
      <circle cx="200" cy="200" r="182" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <ellipse cx="200" cy="200" rx="182" ry="58" stroke="currentColor" strokeWidth="0.75" opacity="0.35" />
      {Array.from({ length: grooveCount }).map((_, i) => {
        const t = i / (grooveCount - 1);
        const angleDeg = -78 + t * 156;
        const bulge = 176 * Math.cos((angleDeg * Math.PI) / 180);
        const cx = 200 + bulge;
        const centerCloseness = 1 - Math.abs(t - 0.5) * 2;
        return (
          <path
            key={i}
            d={`M200 20 Q ${cx.toFixed(1)} 200 200 380`}
            stroke="currentColor"
            strokeWidth="1"
            opacity={0.3 + centerCloseness * 0.3}
          />
        );
      })}
      <circle cx="200" cy="200" r="9" fill="currentColor" opacity="0.6" />
    </svg>
  );
}
