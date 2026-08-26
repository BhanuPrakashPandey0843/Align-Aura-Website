import type { NavLink } from "@/types/nav";
import { PUBLIC_ROUTES } from "@/constants/routes";
import { SECTION_IDS } from "@/constants/sections";

// Single-page navigation: Home, About Us, What We Offer, and Vedic
// Wisdom all scroll to sections on the homepage. Contact Us stays a
// standalone route (with its own booking form), so it's a normal link.
export const PUBLIC_NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/", sectionId: SECTION_IDS.home },
  { label: "About Us", href: `/#${SECTION_IDS.about}`, sectionId: SECTION_IDS.about },
  { label: "What We Offer", href: `/#${SECTION_IDS.offer}`, sectionId: SECTION_IDS.offer },
  { label: "Vedic Wisdom", href: `/#${SECTION_IDS.wisdom}`, sectionId: SECTION_IDS.wisdom },
  { label: "Contact Us", href: PUBLIC_ROUTES.contact },
];

export const SITE_NAME = "Align Aura";
export const SITE_DESCRIPTION =
  "Align Aura — guidance and offerings rooted in Vedic wisdom.";
export const SITE_URL = "https://alignaura.com";
