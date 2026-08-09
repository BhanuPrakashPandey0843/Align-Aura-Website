import { cn } from "@/lib/utils";

const SYMBOLS = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];

// Decorative, slowly-rotating zodiac ring + inner moon for the hero. Pure
// CSS animation (no JS), respects prefers-reduced-motion via the
// .animate-spin-slow utilities defined in globals.css.
export function ZodiacRing({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none relative", className)}>
      {/* outer dashed ring of zodiac glyphs, rotating */}
      <div className="animate-spin-slow absolute inset-0 rounded-full border border-primary-light/20">
        {SYMBOLS.map((symbol, i) => {
          const angle = (360 / SYMBOLS.length) * i;
          return (
            <span
              key={symbol}
              className="absolute left-1/2 top-1/2 font-heading text-lg text-primary-light/50"
              style={{
                transform: `rotate(${angle}deg) translate(0, -160px) rotate(${-angle}deg)`,
              }}
            >
              {symbol}
            </span>
          );
        })}
      </div>

      {/* inner constellation ring, counter-rotating */}
      <div className="animate-spin-reverse-slow absolute inset-10 rounded-full border border-dashed border-accent/25" />

      {/* radiant moon core */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="animate-moon-glow h-24 w-24 rounded-full bg-[radial-gradient(circle_at_32%_32%,#fdf3df_0%,#f2c873_35%,#e6a13d_70%,#b58a37_100%)] sm:h-28 sm:w-28" />
      </div>
    </div>
  );
}
