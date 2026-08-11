import { PUBLIC_ROUTES } from "@/constants/routes";

export type ServiceMotif = "vastu" | "numerology" | "numero-vastu";

export interface PremiumService {
  slug: string;
  href: string;
  category: string;
  title: string;
  description: string;
  /** Display price, already formatted for the card (e.g. "$75"). */
  price: string;
  priceValue: number;
  currency: "CAD";
  motif: ServiceMotif;
}

// The three premium Home-page offerings — Vastu, Numerology, and the
// combined Numero-Vastu reading. Shared between the Home services
// section and each service's dedicated booking page so copy and
// pricing only need to change in one place.
export const PREMIUM_SERVICES: PremiumService[] = [
  {
    slug: "vastu-consultation",
    href: PUBLIC_ROUTES.vastuConsultation,
    category: "Vastu",
    title: "Vastu Consultation",
    description: "Empower your spaces for better energy alignment.",
    price: "$75",
    priceValue: 75,
    currency: "CAD",
    motif: "vastu",
  },
  {
    slug: "numerology-readings",
    href: PUBLIC_ROUTES.numerologyReadings,
    category: "Numerology",
    title: "Numerology Readings",
    description: "Your birth numbers aren't random. They're a map. Let's read it.",
    price: "$75",
    priceValue: 75,
    currency: "CAD",
    motif: "numerology",
  },
  {
    slug: "numero-vastu-reading",
    href: PUBLIC_ROUTES.numeroVastuReading,
    category: "Numero-Vastu",
    title: "Numero-Vastu Reading",
    description: "Decode your numbers. Align your space. Elevate your life.",
    price: "$90",
    priceValue: 90,
    currency: "CAD",
    motif: "numero-vastu",
  },
];

export function getServiceBySlug(slug: string): PremiumService | undefined {
  return PREMIUM_SERVICES.find((service) => service.slug === slug);
}
