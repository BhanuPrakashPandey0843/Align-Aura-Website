import type { NavLink } from "@/types/nav";
import { PUBLIC_ROUTES } from "@/constants/routes";

export const PUBLIC_NAV_LINKS: NavLink[] = [
  { label: "Home", href: PUBLIC_ROUTES.home },
  { label: "Who We Are", href: PUBLIC_ROUTES.whoWeAre },
  { label: "What We Offer", href: PUBLIC_ROUTES.whatWeOffer },
  { label: "Blogs & Articles", href: PUBLIC_ROUTES.blog },
  { label: "Vedic Wisdom", href: PUBLIC_ROUTES.vedicWisdom },
  { label: "Contact Us", href: PUBLIC_ROUTES.contact },
];

export const SITE_NAME = "Align Aura";
export const SITE_DESCRIPTION =
  "Align Aura — guidance and offerings rooted in Vedic wisdom.";
export const SITE_URL = "https://alignaura.com";
