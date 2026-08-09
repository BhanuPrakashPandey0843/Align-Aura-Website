import Link from "next/link";
import { Star, Leaf, Flame } from "lucide-react";
import { PlaceholderSection } from "@/components/sections/PlaceholderSection";
import { Card, CardContent } from "@/components/ui/Card";
import { FadeInStagger, FadeInStaggerItem } from "@/components/animations/FadeInStagger";
import { buttonVariants } from "@/components/ui/Button";
import { PUBLIC_ROUTES } from "@/constants/routes";

// A small, curated slice of the full offerings list on /what-we-offer —
// keep this in sync loosely, it doesn't need to be exhaustive.
const FEATURED_SERVICES = [
  {
    icon: Star,
    title: "Vedic Astrology Reading",
    description: "A personalized birth chart reading exploring your path, timing, and purpose.",
    price: "From $120",
    featured: true,
  },
  {
    icon: Leaf,
    title: "Ayurvedic Consultation",
    description: "One-on-one guidance on diet, routine, and lifestyle suited to your constitution.",
    price: "From $95",
  },
  {
    icon: Flame,
    title: "Meditation Coaching",
    description: "Guided sessions to build a sustainable, personal meditation practice.",
    price: "From $75",
  },
];

export function FeaturedOfferings() {
  return (
    <PlaceholderSection
      eyebrow="Offerings"
      title="Guidance for wherever you are"
      description="A few of our most requested sessions — explore the full list when you're ready to book."
    >
      <div className="flex flex-col gap-10">
        <FadeInStagger className="grid gap-6 sm:grid-cols-3">
          {FEATURED_SERVICES.map(({ icon: Icon, title, description, price, featured }) => (
            <FadeInStaggerItem key={title}>
              <Card className={featured ? "relative h-full border-accent/40" : "h-full"}>
                {featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-[linear-gradient(135deg,var(--accent)_0%,var(--accent-hover)_100%)] px-3 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-accent-foreground shadow-[var(--shadow-glow-gold)]">
                    Most Requested
                  </span>
                )}
                <CardContent className="flex h-full flex-col gap-4 p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" aria-hidden />
                    </span>
                    <span className="rounded-full bg-accent/10 px-3 py-1 font-sans text-xs font-bold text-accent">
                      {price}
                    </span>
                  </div>
                  <h3 className="font-heading text-[24px] text-foreground">{title}</h3>
                  <p className="font-sans text-[15px] leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                  <Link
                    href={PUBLIC_ROUTES.contact}
                    className={buttonVariants({
                      variant: "ghost",
                      size: "sm",
                      className: "mt-auto w-fit px-0 text-primary hover:bg-transparent hover:underline",
                    })}
                  >
                    Book this session &rarr;
                  </Link>
                </CardContent>
              </Card>
            </FadeInStaggerItem>
          ))}
        </FadeInStagger>

        <Link
          href={PUBLIC_ROUTES.whatWeOffer}
          className={buttonVariants({ variant: "outline", size: "lg", className: "mx-auto w-fit" })}
        >
          View all offerings
        </Link>
      </div>
    </PlaceholderSection>
  );
}
