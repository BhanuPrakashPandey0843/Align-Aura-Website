import { cn } from "@/lib/utils";

// Deterministic pseudo-random star field — same output on server and
// client (no Math.random) so there's no hydration mismatch, and no
// animation loop / canvas cost. Pure CSS twinkle via staggered delays.
function generateStars(count: number, seed: number) {
  const stars = [];
  let value = seed;
  const next = () => {
    // simple LCG, deterministic
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };

  for (let i = 0; i < count; i++) {
    stars.push({
      top: next() * 100,
      left: next() * 100,
      size: 1 + next() * 2,
      delay: next() * 5,
      duration: 3 + next() * 4,
      isGold: next() > 0.82,
    });
  }
  return stars;
}

export interface StarFieldProps {
  count?: number;
  seed?: number;
  className?: string;
}

// Absolutely-positioned twinkling star field. Parent must be `relative`
// with `overflow-hidden`.
export function StarField({ count = 50, seed = 7, className }: StarFieldProps) {
  const stars = generateStars(count, seed);

  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0", className)}>
      {stars.map((star, i) => (
        <span
          key={i}
          className="animate-twinkle absolute rounded-full"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.isGold ? "#c9963f" : "#25ab8e",
            boxShadow: star.isGold
            ? "0 0 6px 1px rgba(201,150,63,0.35)"
            : "0 0 5px 1px rgba(37,171,142,0.3)",
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
