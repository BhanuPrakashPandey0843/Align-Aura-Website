import { Clock3 } from "lucide-react";
import { Container } from "@/components/common/Container";
import { FadeIn } from "@/components/animations/FadeIn";
import { StarField } from "@/components/common/StarField";
import { LotusMandala } from "@/components/common/LotusMandala";

export interface LegalHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  lastUpdated: string;
}

// Header for the legal pages (Privacy Policy / Terms of Service). Deliberately
// built from the exact same recipe as the shared `Hero` component — background
// color, nebula washes, star field, floating aura blobs — so these pages read
// as a natural extension of every other interior page rather than a
// bolted-on template. The right-side motif is a quiet lotus mandala instead
// of Hero's spinning zodiac ring — a calmer, more legible fit for a trust page.
export function LegalHero({ eyebrow, title, description, lastUpdated }: LegalHeroProps) {
  return (
    <section className="relative overflow-hidden bg-background py-24 sm:py-32">
      {/* base radial nebula wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(37,171,142,0.16),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_85%_20%,rgba(181,138,55,0.1),transparent_60%)]"
      />

      <StarField count={70} seed={23} />

      {/* floating aura blobs */}
      <div
        aria-hidden
        className="animate-float-slow pointer-events-none absolute -top-24 right-[-8%] h-80 w-80 rounded-full bg-primary/[0.14] blur-[90px]"
      />
      <div
        aria-hidden
        className="animate-float-slower pointer-events-none absolute bottom-[-15%] left-[-10%] h-72 w-72 rounded-full bg-accent/[0.12] blur-[90px]"
      />
      <div
        aria-hidden
        className="animate-float-slow pointer-events-none absolute right-[8%] top-[55%] h-40 w-40 rounded-full bg-mint/[0.12] blur-[70px]"
      />

      {/* decorative lotus mandala — hidden on small screens, right-aligned on
          large. A slow "breathing" scale/opacity animation instead of a
          spin, so it reads as a quiet, sacred presence rather than a
          spinning graphic. */}
      <div className="pointer-events-none absolute right-[-20px] top-1/2 hidden -translate-y-1/2 opacity-80 lg:block xl:right-[40px]">
        <LotusMandala className="animate-breathe h-[260px] w-[260px] xl:h-[300px] xl:w-[300px]" />
      </div>

      <Container className="relative">
        <FadeIn className="flex max-w-3xl flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/[0.06] px-4 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-accent">
            <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />
            {eyebrow}
          </span>
          <h1 className="font-heading text-[34px] leading-[1.18] tracking-wide text-foreground sm:text-[46px] lg:text-[56px]">
            {title}
          </h1>
          <p className="max-w-2xl font-sans text-lg leading-[1.75] text-muted-foreground sm:text-[19px]">
            {description}
          </p>
          <div className="mt-1 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-2 font-sans text-xs text-muted-foreground shadow-[var(--shadow-elevated)]">
            <Clock3 className="h-3.5 w-3.5 text-accent" aria-hidden />
            Last updated {lastUpdated}
          </div>
        </FadeIn>
      </Container>

      {/* soft bottom fade into the content section that follows */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background"
      />
    </section>
  );
}
