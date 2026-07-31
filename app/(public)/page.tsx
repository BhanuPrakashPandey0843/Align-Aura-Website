import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { PlaceholderSection } from "@/components/sections/PlaceholderSection";
import { buttonVariants } from "@/components/ui/Button";
import { PUBLIC_ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Align Aura offers guidance and offerings rooted in Vedic wisdom for a more intentional life.",
};

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="Align Aura"
        title="Guidance rooted in timeless Vedic wisdom"
        description="A calm, considered space for reflection, learning, and offerings that help you live with more intention."
      >
        <div className="mt-2 flex flex-wrap gap-4">
          <Link href={PUBLIC_ROUTES.whatWeOffer} className={buttonVariants({ size: "lg" })}>
            Explore Offerings
          </Link>
          <Link
            href={PUBLIC_ROUTES.contact}
            className={buttonVariants({ size: "lg", variant: "secondary" })}
          >
            Book a Session
          </Link>
        </div>
      </Hero>

      {/* Future implementation: featured offerings / services overview */}
      <PlaceholderSection
        eyebrow="What We Offer"
        title="A glimpse of our offerings"
        description="Highlight the core services here — readings, consultations, courses, or whatever Align Aura provides."
      />

      {/* Future implementation: introduction to who we are, with imagery */}
      <PlaceholderSection
        eyebrow="Who We Are"
        title="Rooted in tradition, guided by care"
        description="A short introduction to the people and philosophy behind Align Aura."
        tint
      />

      {/* Future implementation: featured blog posts / articles */}
      <PlaceholderSection
        eyebrow="Vedic Wisdom"
        title="Recent reflections"
        description="Surface the latest blog posts or Vedic wisdom articles here."
      />

      {/* Future implementation: call to action to book / contact */}
      <PlaceholderSection
        title="Begin your journey"
        description="A closing call-to-action inviting visitors to book a session or get in touch."
        align="center"
        tint
      />
    </>
  );
}
