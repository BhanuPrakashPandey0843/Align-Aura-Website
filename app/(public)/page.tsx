import type { Metadata } from "next";
import { HomeHero } from "@/components/sections/HomeHero";
import type { HeroSlide } from "@/components/sections/HeroCarousel";
import { PremiumServices } from "@/components/sections/PremiumServices";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { WisdomPreview } from "@/components/sections/WisdomPreview";
import { FinalCta } from "@/components/sections/FinalCta";
import { PUBLIC_ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Align Aura offers guidance and offerings rooted in Vedic wisdom for a more intentional life.",
};

// Client-approved hero copy (exact wording — do not edit without client
// sign-off). A single slide keeps HomeHero static: left-aligned,
// vertically centered text balanced against the mandala mark on the right.
const HERO_SLIDES: HeroSlide[] = [
  {
    eyebrow: "Align Aura",
    title: "Vastu and Numerology: Vedic Wisdom for Modern Life",
    description:
      "Drawn from ancient sciences, we offer spatial and numerical guidance for discerning seekers of clarity and excellence.",
    primaryCta: { label: "Book a Consultation", href: PUBLIC_ROUTES.contact },
    motif: "mandala",
  },
];

export default function HomePage() {
  return (
    <>
      <HomeHero slides={HERO_SLIDES} />

      <AboutPreview />

      <PremiumServices />

      <WisdomPreview />

      <FinalCta />
    </>
  );
}
