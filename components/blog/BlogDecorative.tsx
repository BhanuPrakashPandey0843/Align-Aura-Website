import { VastuMotif, NumerologyMotif } from "@/components/common/ServiceMotifs";
import { cn } from "@/lib/utils";

// A faint vertical strand of graduated bead-like dots — a quiet,
// modernized rudraksha reference threaded down the edge of the Journal
// sections. Purely geometric and very low-opacity so it rewards a second
// look rather than announcing itself.
function BeadStrand({ className }: { className?: string }) {
  const sizes = [2, 3, 4, 5, 6, 5, 4, 3, 2];
  return (
    <div className={cn("flex flex-col items-center gap-6", className)}>
      <span aria-hidden className="h-10 w-px bg-gradient-to-b from-transparent to-border-strong" />
      {sizes.map((size, i) => (
        <span
          key={i}
          aria-hidden
          className={cn("rounded-full", i === 4 ? "bg-accent/40" : "bg-primary/25")}
          style={{ width: size, height: size }}
        />
      ))}
      <span aria-hidden className="h-10 w-px bg-gradient-to-t from-transparent to-border-strong" />
    </div>
  );
}

// Very faint Vastu grid + Numerology numerals sitting behind the Journal
// sections — a subtle nod to what AlignAura actually practices, kept low
// opacity so it never competes with readability. A thin bead strand on
// each edge adds a second, closer layer of detail. Purely decorative.
export function BlogDecorative({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <VastuMotif className="absolute -left-16 -top-16 h-72 w-72 text-primary opacity-[0.05] sm:h-96 sm:w-96" />
      <NumerologyMotif className="absolute -bottom-20 -right-12 h-72 w-72 text-accent opacity-[0.05] sm:h-96 sm:w-96" />
      <BeadStrand className="absolute right-6 top-1/2 hidden -translate-y-1/2 opacity-70 lg:flex" />
    </div>
  );
}
