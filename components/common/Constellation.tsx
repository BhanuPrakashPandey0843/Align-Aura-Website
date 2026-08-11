import { cn } from "@/lib/utils";

// Static, decorative constellation line-art. Purely presentational (aria-hidden).
export function Constellation({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 300"
      fill="none"
      className={cn("pointer-events-none", className)}
    >
      <g stroke="url(#constellation-line)" strokeWidth="1">
        <line x1="20" y1="40" x2="90" y2="90" />
        <line x1="90" y1="90" x2="170" y2="60" />
        <line x1="170" y1="60" x2="230" y2="120" />
        <line x1="230" y1="120" x2="320" y2="90" />
        <line x1="90" y1="90" x2="120" y2="180" />
        <line x1="120" y1="180" x2="60" y2="230" />
        <line x1="230" y1="120" x2="260" y2="220" />
        <line x1="260" y1="220" x2="340" y2="260" />
      </g>
      <g fill="#2f9c81">
        <circle cx="20" cy="40" r="2" />
        <circle cx="90" cy="90" r="2.5" />
        <circle cx="170" cy="60" r="2" />
        <circle cx="230" cy="120" r="2.5" />
        <circle cx="320" cy="90" r="2" />
        <circle cx="120" cy="180" r="2" />
        <circle cx="60" cy="230" r="1.5" />
        <circle cx="260" cy="220" r="2" />
        <circle cx="340" cy="260" r="1.5" />
      </g>
      <defs>
        <linearGradient id="constellation-line" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#25ab8e" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#9c7530" stopOpacity="0.12" />
        </linearGradient>
      </defs>
    </svg>
  );
}
