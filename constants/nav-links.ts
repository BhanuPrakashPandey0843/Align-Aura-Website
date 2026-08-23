import type { NavLink } from "@/types/nav";
import { PUBLIC_ROUTES } from "@/constants/routes";

// Client-approved primary navigation: Home, About Us, What We Offer,
// Vedic Wisdom (represents the blog/journal content), Contact Us.
export const PUBLIC_NAV_LINKS: NavLink[] = [
  { label: "Home", href: PUBLIC_ROUTES.home },
  { label: "About Us", href: PUBLIC_ROUTES.whoWeAre },
  { label: "What We Offer", href: PUBLIC_ROUTES.whatWeOffer },
  { label: "Vedic Wisdom", href: PUBLIC_ROUTES.vedicWisdom },
  { label: "Contact Us", href: PUBLIC_ROUTES.contact },
];

export const SITE_NAME = "Align Aura";
export const SITE_DESCRIPTION =
  "Align Aura — guidance and offerings rooted in Vedic wisdom.";
export const SITE_URL = "https://alignaura.com";
