import type { Metadata } from "next";
import { HomeHero } from "@/components/sections/HomeHero";
import type { HeroSlide } from "@/components/sections/HeroCarousel";
import { TrustBand } from "@/components/sections/TrustBand";
import { PremiumServices } from "@/components/sections/PremiumServices";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { WisdomPreview } from "@/components/sections/WisdomPreview";
import { FinalCta } from "@/components/sections/FinalCta";
import { PUBLIC_ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Align Aura offers guidance and offerings rooted in Vedic wisdom for a more intentional life.",
};

const HERO_SLIDES: HeroSlide[] = [
  {
    eyebrow: "Align Aura",
    title: "Guidance Rooted in Timeless Vedic Wisdom",
    description:
      "A calm, considered space for reflection, learning, and offerings that help you live with more intention.",
    primaryCta: { label: "Explore Offerings", href: PUBLIC_ROUTES.whatWeOffer },
    secondaryCta: { label: "Book a Session", href: PUBLIC_ROUTES.contact },
    motif: "mandala",
  },
  {
    eyebrow: "Personal Astrology",
    title: "Discover the Story Written in Your Stars",
    description:
      "One-on-one birth chart readings that translate ancient Vedic astrology into clear, practical guidance for the life you're living now.",
    primaryCta: { label: "Book a Reading", href: PUBLIC_ROUTES.contact },
    secondaryCta: { label: "Meet Your Guide", href: PUBLIC_ROUTES.whoWeAre },
    motif: "constellation",
  },
  {
    eyebrow: "Mindful Rituals",
    title: "Sacred Practices for Everyday Balance",
    description:
      "Simple, grounded rituals drawn from Vedic tradition — designed to fit real life, not replace it.",
    primaryCta: { label: "Explore Rituals", href: PUBLIC_ROUTES.whatWeOffer },
    motif: "lotus",
  },
  {
    eyebrow: "Vedic Wisdom",
    title: "Ancient Teachings for a Modern Life",
    description:
      "Essays, explainers, and reflections that make centuries-old wisdom feel immediately useful.",
    primaryCta: { label: "Read Our Wisdom", href: PUBLIC_ROUTES.vedicWisdom },
    secondaryCta: { label: "Visit the Blog", href: PUBLIC_ROUTES.blog },
    motif: "arch",
  },
];

export default function HomePage() {
  return (
    <>
      <HomeHero slides={HERO_SLIDES} />

      <TrustBand />

      <AboutPreview />

      <PremiumServices />

      <Testimonials />

      <WisdomPreview />

      <FinalCta />
    </>
  );
}
