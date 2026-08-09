import Link from "next/link";
import { Container } from "@/components/common/Container";
import { StarField } from "@/components/common/StarField";
import { FadeIn } from "@/components/animations/FadeIn";
import { buttonVariants } from "@/components/ui/Button";
import { PUBLIC_ROUTES } from "@/constants/routes";

// Closing call-to-action band shown at the bottom of the homepage —
// mirrors the cosmic treatment used in Hero, at a smaller scale.
export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-background-deep py-24 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(37,171,142,0.18),transparent_60%)]"
      />
      <StarField count={40} seed={23} />

      <div
        aria-hidden
        className="animate-float-slow pointer-events-none absolute -top-16 left-[-6%] h-64 w-64 rounded-full bg-primary/[0.12] blur-[90px]"
      />
      <div
        aria-hidden
        className="animate-float-slower pointer-events-none absolute bottom-[-20%] right-[-8%] h-72 w-72 rounded-full bg-accent/[0.1] blur-[90px]"
      />

      <Container className="relative">
        <FadeIn className="mx-auto flex max-w-2xl flex-col items-center gap-7 text-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/[0.06] px-4 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-accent">
            <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />
            Begin Your Journey
          </span>
          <h2 className="font-heading text-[32px] leading-[1.2] tracking-wide text-foreground sm:text-[42px]">
            Ready for a little more clarity?
          </h2>
          <p className="max-w-xl font-sans text-lg leading-[1.75] text-muted-foreground">
            Book a session and take the first step toward guidance rooted in timeless Vedic
            wisdom.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-4">
            <Link href={PUBLIC_ROUTES.contact} className={buttonVariants({ size: "lg" })}>
              Book a Session
            </Link>
            <Link
              href={PUBLIC_ROUTES.whatWeOffer}
              className={buttonVariants({ size: "lg", variant: "secondary" })}
            >
              Explore Offerings
            </Link>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
