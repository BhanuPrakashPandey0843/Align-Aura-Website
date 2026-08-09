"use client";

import { ReactLenis } from "lenis/react";

// Global Lenis smooth-scroll instance. Purely a feel/interaction layer —
// it doesn't touch layout, routing, or content, and respects the user's
// reduced-motion preference.
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        duration: 1.1,
        easing: (t: number) => 1 - Math.pow(1 - t, 3),
        smoothWheel: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
