import type Lenis from "lenis";
import { NAVBAR_SCROLL_OFFSET } from "@/constants/sections";

/**
 * Smoothly scrolls to a homepage section by id, accounting for the
 * sticky navbar's height. Uses the Lenis instance when available (for
 * the premium eased scroll feel); falls back to the native smooth
 * scroll so the button still works if Lenis hasn't mounted yet.
 */
export function scrollToSection(id: string, lenis?: Lenis) {
  const el = document.getElementById(id);
  if (!el) return;

  if (lenis) {
    lenis.scrollTo(el, { offset: -NAVBAR_SCROLL_OFFSET, duration: 1.2 });
    return;
  }

  const top = el.getBoundingClientRect().top + window.scrollY - NAVBAR_SCROLL_OFFSET;
  window.scrollTo({ top, behavior: "smooth" });
}
