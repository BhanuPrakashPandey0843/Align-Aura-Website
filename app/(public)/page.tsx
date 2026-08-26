import type { Metadata } from "next";
import { HomeHero } from "@/components/sections/HomeHero";
import type { HeroSlide } from "@/components/sections/HeroCarousel";
import { PremiumServices } from "@/components/sections/PremiumServices";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { WisdomPreview } from "@/components/sections/WisdomPreview";
import { FinalCta } from "@/components/sections/FinalCta";
import { PUBLIC_ROUTES } from "@/constants/routes";
import { SECTION_IDS } from "@/constants/sections";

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

// Single-page homepage: every nav destination (Home, About Us, What We
// Offer, Vedic Wisdom) is an anchor-scrollable section here — see
// constants/sections.ts and components/navigation for the scroll-spy +
// smooth-scroll wiring. Contact Us remains its own route (/contact),
// since it carries a dedicated booking form.
export default function HomePage() {
  return (
    <>
      <div id={SECTION_IDS.home} className="scroll-mt-[132px]">
        <HomeHero slides={HERO_SLIDES} />
      </div>

      <div id={SECTION_IDS.about} className="scroll-mt-[132px]">
        <AboutPreview />
      </div>

      <div id={SECTION_IDS.offer} className="scroll-mt-[132px]">
        <PremiumServices />
      </div>

      <div id={SECTION_IDS.wisdom} className="scroll-mt-[132px]">
        <WisdomPreview />
      </div>

      <FinalCta />
    </>
  );
}
