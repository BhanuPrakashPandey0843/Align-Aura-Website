import { cn } from "@/lib/utils";

// Decorative, static line-art motifs for the premium service cards on the
// Home page. Built in the same hand-drawn-SVG language as the hero's
// MandalaMotif / ConstellationMotif / ArchMotif (components/sections/
// HeroCarousel.tsx) so the new section reads as part of the original
// design system rather than an unrelated add-on. Purely presentational.

/**
 * Vastu Consultation — architectural geometry: a home/arch silhouette
 * resolved through a mandala grid, with fine golden alignment lines.
 */
export function VastuMotif({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 400 400" className={cn("overflow-visible", className)} fill="none">
      {/* outer alignment rings */}
      <circle cx="200" cy="205" r="150" stroke="currentColor" strokeWidth="1" opacity="0.16" />
      <circle cx="200" cy="205" r="112" stroke="currentColor" strokeWidth="1" strokeDasharray="2 7" opacity="0.28" />

      {/* 3x3 vastu grid, faint */}
      {[-56, 0, 56].map((dx) =>
        [-56, 0, 56].map((dy) => (
          <rect
            key={`${dx}-${dy}`}
            x={200 + dx - 26}
            y={205 + dy - 26}
            width="52"
            height="52"
            stroke="currentColor"
            strokeWidth="0.75"
            opacity="0.22"
          />
        ))
      )}

      {/* home / arch silhouette */}
      <path
        d="M132 260 V190 L200 140 L268 190 V260"
        className="text-primary"
        stroke="currentColor"
        strokeWidth="1.6"
        opacity="0.85"
      />
      <path d="M156 260 V206 H244 V260" className="text-primary" stroke="currentColor" strokeWidth="1.3" opacity="0.65" />
      <line x1="200" y1="206" x2="200" y2="260" className="text-primary" stroke="currentColor" strokeWidth="1" opacity="0.5" />

      {/* central energy point */}
      <circle cx="200" cy="205" r="6" fill="currentColor" opacity="0.9" />
      <circle cx="200" cy="205" r="16" stroke="currentColor" strokeWidth="1" opacity="0.5" />

      {/* radiating alignment lines */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (Math.PI / 4) * i;
        return (
          <line
            key={i}
            x1={200 + Math.cos(angle) * 96}
            y1={205 + Math.sin(angle) * 96}
            x2={200 + Math.cos(angle) * 148}
            y2={205 + Math.sin(angle) * 148}
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.3"
          />
        );
      })}
    </svg>
  );
}

/**
 * Numerology Readings — celestial numerals: faint constellation lines
 * threading between a few softly-glowing digits.
 */
export function NumerologyMotif({ className }: { className?: string }) {
  const nodes = [
    { x: 96, y: 96, n: "7" },
    { x: 200, y: 70, n: "3" },
    { x: 300, y: 108, n: "9" },
    { x: 128, y: 220, n: "1" },
    { x: 268, y: 236, n: "5" },
    { x: 200, y: 310, n: "2" },
  ];
  return (
    <svg aria-hidden viewBox="0 0 400 380" className={cn("overflow-visible", className)} fill="none">
      <circle cx="200" cy="196" r="150" stroke="currentColor" strokeWidth="1" opacity="0.14" />

      <g className="text-primary" stroke="currentColor" strokeWidth="1" opacity="0.4">
        <line x1={nodes[0].x} y1={nodes[0].y} x2={nodes[1].x} y2={nodes[1].y} />
        <line x1={nodes[1].x} y1={nodes[1].y} x2={nodes[2].x} y2={nodes[2].y} />
        <line x1={nodes[0].x} y1={nodes[0].y} x2={nodes[3].x} y2={nodes[3].y} />
        <line x1={nodes[2].x} y1={nodes[2].y} x2={nodes[4].x} y2={nodes[4].y} />
        <line x1={nodes[3].x} y1={nodes[3].y} x2={nodes[5].x} y2={nodes[5].y} />
        <line x1={nodes[4].x} y1={nodes[4].y} x2={nodes[5].x} y2={nodes[5].y} />
      </g>

      {nodes.map((node) => (
        <g key={node.n}>
          <circle cx={node.x} cy={node.y} r="17" stroke="currentColor" strokeWidth="1" opacity="0.35" />
          <circle cx={node.x} cy={node.y} r="2.4" fill="currentColor" opacity="0.9" />
          <text
            x={node.x}
            y={node.y + 5.5}
            textAnchor="middle"
            fontSize="13"
            fontFamily="var(--font-heading)"
            fill="currentColor"
            opacity="0.75"
          >
            {node.n}
          </text>
        </g>
      ))}

      {/* faint zodiac-style dashed orbit */}
      <circle
        cx="200"
        cy="196"
        r="112"
        className="text-accent"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="1.5 7"
        opacity="0.4"
      />
    </svg>
  );
}

/**
 * Numero-Vastu Reading — the two languages balanced: architectural grid
 * on one side, celestial numerals + orbit on the other, meeting at a
 * shared central point.
 */
export function NumeroVastuMotif({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 400 380" className={cn("overflow-visible", className)} fill="none">
      <circle cx="200" cy="190" r="152" stroke="currentColor" strokeWidth="1" opacity="0.14" />

      {/* left: architectural grid quadrant */}
      <g opacity="0.55">
        {[0, 1, 2].map((row) =>
          [0, 1].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={68 + col * 40}
              y={120 + row * 40}
              width="36"
              height="36"
              stroke="currentColor"
              strokeWidth="0.75"
              opacity="0.35"
            />
          ))
        )}
        <path
          d="M64 264 V176 L148 176 V264"
          className="text-primary"
          stroke="currentColor"
          strokeWidth="1.4"
          opacity="0.75"
        />
      </g>

      {/* right: celestial numerals */}
      <g className="text-accent" opacity="0.85">
        <circle cx="300" cy="140" r="15" stroke="currentColor" strokeWidth="1" opacity="0.4" />
        <text x="300" y="145" textAnchor="middle" fontSize="12" fontFamily="var(--font-heading)" fill="currentColor">
          9
        </text>
        <circle cx="330" cy="200" r="15" stroke="currentColor" strokeWidth="1" opacity="0.4" />
        <text x="330" y="205" textAnchor="middle" fontSize="12" fontFamily="var(--font-heading)" fill="currentColor">
          4
        </text>
        <circle cx="292" cy="248" r="15" stroke="currentColor" strokeWidth="1" opacity="0.4" />
        <text x="292" y="253" textAnchor="middle" fontSize="12" fontFamily="var(--font-heading)" fill="currentColor">
          6
        </text>
        <line x1="300" y1="140" x2="330" y2="200" stroke="currentColor" strokeWidth="1" opacity="0.35" />
        <line x1="330" y1="200" x2="292" y2="248" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      </g>

      {/* connecting balance line + central node where the two meet */}
      <line x1="148" y1="194" x2="252" y2="194" stroke="currentColor" strokeWidth="1" strokeDasharray="1.5 6" opacity="0.4" />
      <circle cx="200" cy="194" r="7" fill="currentColor" opacity="0.9" />
      <circle cx="200" cy="194" r="18" stroke="currentColor" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}
