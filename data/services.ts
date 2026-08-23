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
  /** Session length, e.g. "30 minutes". */
  duration: string;
  motif: ServiceMotif;
}

// The three premium Home-page offerings — Vastu, Numerology, and the
// combined Numero-Vastu reading. Shared between the Home services
// section and each service's dedicated booking page so copy and
// pricing only need to change in one place.
// Client-approved copy, pricing, and duration — exact wording, do not
// edit without client sign-off. Exactly three offerings, no additions.
export const PREMIUM_SERVICES: PremiumService[] = [
  {
    slug: "vastu-consultation",
    href: PUBLIC_ROUTES.vastuConsultation,
    category: "Vastu",
    title: "Vastu Consultation",
    description:
      "A direction-by-direction assessment of your home or workspace, identifying where the layout or flow is working against your goals — and the practical adjustments that can support you.",
    price: "$75",
    priceValue: 75,
    currency: "CAD",
    duration: "30 minutes",
    motif: "vastu",
  },
  {
    slug: "numerology-readings",
    href: PUBLIC_ROUTES.numerologyReadings,
    category: "Numerology",
    title: "Numerology Reading",
    description:
      "Your Life Path, Destiny, and core numbers decoded into clear insights you can use for decisions, timing, and personal direction.",
    price: "$75",
    priceValue: 75,
    currency: "CAD",
    duration: "30 minutes",
    motif: "numerology",
  },
  {
    slug: "numero-vastu-reading",
    href: PUBLIC_ROUTES.numeroVastuReading,
    category: "Numero-Vastu",
    title: "Numero-Vastu Reading",
    description:
      "A combined reading of both disciplines. Your birth numbers and your living space are rarely considered together — but they influence you every day. This session connects them.",
    price: "$90",
    priceValue: 90,
    currency: "CAD",
    duration: "30 minutes",
    motif: "numero-vastu",
  },
];

export function getServiceBySlug(slug: string): PremiumService | undefined {
  return PREMIUM_SERVICES.find((service) => service.slug === slug);
}
