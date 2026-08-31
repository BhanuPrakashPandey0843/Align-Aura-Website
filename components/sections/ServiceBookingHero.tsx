import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/common/Container";
import { StarField } from "@/components/common/StarField";
import { FadeIn } from "@/components/animations/FadeIn";
import { VastuMotif, NumerologyMotif, NumeroVastuMotif } from "@/components/common/ServiceMotifs";
import { BookingForm } from "@/components/forms/BookingForm";
import { PUBLIC_ROUTES } from "@/constants/routes";
import type { PremiumService } from "@/data/services";

const MOTIFS: Record<PremiumService["motif"], React.ComponentType<{ className?: string }>> = {
  vastu: VastuMotif,
  numerology: NumerologyMotif,
  "numero-vastu": NumeroVastuMotif,
};

// Full booking page for a single premium service — a natural continuation
// of its Home-page card: same celestial dark surface, same gold/aqua
// brand hues, decorative motif on one side and the booking form on the
// other (stacked on mobile).
export function ServiceBookingHero({ service }: { service: PremiumService }) {
  const Motif = MOTIFS[service.motif];

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#0a1d19_0%,#0d2822_45%,#091815_100%)] py-20 sm:py-28 lg:py-32">
      {/* atmosphere */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(63,210,176,0.16),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_85%_20%,rgba(219,169,86,0.1),transparent_60%)]"
      />
      <StarField count={80} seed={service.slug.length * 17} className="opacity-70" />
      <div
        aria-hidden
        className="animate-float-slow pointer-events-none absolute -top-24 right-[-8%] h-80 w-80 rounded-full bg-[#3fd2b0]/[0.12] blur-[100px]"
      />
      <div
        aria-hidden
        className="animate-float-slower pointer-events-none absolute bottom-[-15%] left-[-10%] h-72 w-72 rounded-full bg-[#dba956]/[0.12] blur-[100px]"
      />

      <Container className="relative">
        <FadeIn>
          <Link
            href={PUBLIC_ROUTES.home}
            className="mb-10 inline-flex items-center gap-2 font-sans text-sm font-medium text-[#f6f0e4]/60 transition-colors duration-300 hover:text-[#dba956]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to services
          </Link>
        </FadeIn>

        <div className="grid gap-16 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          {/* ============ left: service intro ============ */}
          <FadeIn className="relative flex flex-col gap-7">
            {/* faded decorative motif, sits behind the copy on large screens */}
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-y-16 -left-6 -z-10 hidden w-[420px] opacity-[0.16] lg:block"
            >
              <Motif className="h-full w-full text-[#dba956]" />
            </div>

            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[rgba(219,169,86,0.35)] bg-[rgba(219,169,86,0.08)] px-4 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#dba956]">
              <span aria-hidden className="h-1 w-1 rounded-full bg-[#dba956]" />
              Book Your Session
            </span>

            <h1 className="font-heading text-[36px] leading-[1.16] tracking-wide text-[#f6f0e4] sm:text-[48px] lg:text-[54px]">
              {service.title}
            </h1>

            <p className="max-w-lg font-sans text-lg leading-[1.75] text-[#f6f0e4]/70">{service.description}</p>

            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-gradient-gold font-heading text-[48px] leading-none">{service.price}</span>
              <span className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-[#f6f0e4]/50">
                {service.currency}
              </span>
            </div>

            {/* small motif visible on mobile, below the copy */}
            <div aria-hidden className="relative mx-auto h-40 w-40 opacity-40 lg:hidden">
              <Motif className="h-full w-full text-[#dba956]" />
            </div>
          </FadeIn>

          {/* ============ right: booking form panel ============ */}
          <FadeIn delay={0.1}>
            <div className="relative overflow-hidden rounded-[28px] border border-[rgba(219,169,86,0.22)] bg-white/[0.04] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_30px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-7 lg:p-9">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_20%_0%,rgba(63,210,176,0.1),transparent_60%)]"
              />
              <div className="relative flex flex-col gap-1.5 pb-6">
                <h2 className="font-heading text-[22px] text-[#f6f0e4]">Booking information</h2>
                <p className="font-sans text-sm text-[#f6f0e4]/55">
                  Share a few details and we&apos;ll confirm your session by email.
                </p>
              </div>
              <div className="relative">
                {/* useSearchParams inside BookingForm needs a Suspense
                    boundary so these statically-generated service pages
                    can still prerender the rest of the hero. */}
                <Suspense fallback={<div className="h-[420px]" aria-hidden />}>
                  <BookingForm service={service} />
                </Suspense>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>

      {/* soft bottom fade into whatever section follows */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#091815]"
      />
    </section>
  );
}
