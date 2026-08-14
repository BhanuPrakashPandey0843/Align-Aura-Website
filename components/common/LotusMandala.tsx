import { cn } from "@/lib/utils";

// A quiet lotus-mandala glyph — a ring of petals around a nested pair of
// circles. Unlike `RudrakshaMotif` (which is only legible as an abstract
// blurred glow at very low opacity), this is drawn to hold up at moderate,
// fully-visible opacity, so it works as a genuine foreground decoration
// rather than atmospheric background texture.
export function LotusMandala({ className }: { className?: string }) {
  const petalCount = 12;
  return (
    <svg aria-hidden viewBox="0 0 400 400" className={cn("text-accent", className)} fill="none">
      <circle cx="200" cy="200" r="176" stroke="currentColor" strokeWidth="1" opacity="0.32" />
      <circle cx="200" cy="200" r="134" stroke="currentColor" strokeWidth="1" strokeDasharray="1.5 9" opacity="0.4" />

      {Array.from({ length: petalCount }).map((_, i) => {
        const angle = (360 / petalCount) * i;
        return (
          <ellipse
            key={i}
            cx="200"
            cy="104"
            rx="11"
            ry="36"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.5"
            transform={`rotate(${angle} 200 200)`}
          />
        );
      })}

      <circle cx="200" cy="200" r="70" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <circle cx="200" cy="200" r="44" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
      <circle cx="200" cy="200" r="7" fill="currentColor" opacity="0.7" />
    </svg>
  );
}
