// Ids for the homepage's single-page sections. Centralized so the
// navbar, scroll-spy hook, and the sections themselves all agree on the
// same anchors.
export const SECTION_IDS = {
  home: "home",
  about: "about",
  offer: "offer",
  wisdom: "wisdom",
} as const;

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS];

// Ordered top -> bottom, used by the scroll-spy hook to know which
// section is "active" while scrolling.
export const SECTION_ORDER: SectionId[] = [
  SECTION_IDS.home,
  SECTION_IDS.about,
  SECTION_IDS.offer,
  SECTION_IDS.wisdom,
];

// Sticky TopBar (~44px, desktop only) + Navbar header (~88px desktop /
// ~80px mobile) + a little breathing room, so scrolled-to sections don't
// land underneath the fixed nav.
export const NAVBAR_SCROLL_OFFSET = 132;
