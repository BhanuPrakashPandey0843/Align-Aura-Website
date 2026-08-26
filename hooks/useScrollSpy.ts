"use client";

import * as React from "react";
import { NAVBAR_SCROLL_OFFSET } from "@/constants/sections";

/**
 * Tracks which of the given section ids is currently active while the
 * user scrolls, so the navbar can highlight it. Uses IntersectionObserver
 * with a rootMargin that accounts for the sticky navbar height.
 */
export function useScrollSpy(sectionIds: string[]): string | null {
  const [activeId, setActiveId] = React.useState<string | null>(sectionIds[0] ?? null);

  React.useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let bestId: string | null = null;
        let bestRatio = 0;
        for (const [id, ratio] of visibleRatios) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId) setActiveId(bestId);
      },
      {
        // Shrink the top of the viewport by the navbar height so a
        // section only "counts" once it's actually below the fixed nav.
        rootMargin: `-${NAVBAR_SCROLL_OFFSET}px 0px -55% 0px`,
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
