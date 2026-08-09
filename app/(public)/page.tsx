import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { TrustBand } from "@/components/sections/TrustBand";
import { FeaturedOfferings } from "@/components/sections/FeaturedOfferings";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { WisdomPreview } from "@/components/sections/WisdomPreview";
import { FinalCta } from "@/components/sections/FinalCta";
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

      <TrustBand />

      <FeaturedOfferings />

      <AboutPreview />

      <Testimonials />

      <WisdomPreview />

      <FinalCta />
    </>
  );
}
