import Link from "next/link";
import { PlaceholderSection } from "@/components/sections/PlaceholderSection";
import { FadeIn } from "@/components/animations/FadeIn";
import { buttonVariants } from "@/components/ui/Button";
import { PUBLIC_ROUTES } from "@/constants/routes";

export function AboutPreview() {
  return (
    <PlaceholderSection
      eyebrow="Who We Are"
      title="A practice rooted in tradition, offered with care"
      description="Get to know the people and philosophy behind Align Aura."
      tint
    >
      <FadeIn>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div className="gradient-border relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-gradient-to-br from-muted to-border/60">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(37,171,142,0.2),transparent_60%)]" />
          </div>
          <div className="flex flex-col gap-5">
            <p className="font-sans text-[17px] leading-relaxed text-muted-foreground">
              Align Aura began with a simple belief: that ancient Vedic wisdom still has
              something honest and useful to offer modern life. What started as informal
              readings for friends grew into a dedicated practice, built on care, study, and a
              respect for tradition.
            </p>
            <p className="font-sans text-[17px] leading-relaxed text-muted-foreground">
              Today, our small team works together to bring astrology, Ayurveda, and meditation
              into one considered, judgment-free space — for anyone looking to understand
              themselves a little more clearly.
            </p>
            <Link
              href={PUBLIC_ROUTES.whoWeAre}
              className={buttonVariants({ variant: "secondary", size: "md", className: "mt-2 w-fit" })}
            >
              Learn our story
            </Link>
          </div>
        </div>
      </FadeIn>
    </PlaceholderSection>
  );
}
