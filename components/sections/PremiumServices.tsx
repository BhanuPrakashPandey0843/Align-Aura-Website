import { cn } from "@/lib/utils";
import { Container } from "@/components/common/Container";
import { StarField } from "@/components/common/StarField";
import { FadeInStagger, FadeInStaggerItem } from "@/components/animations/FadeInStagger";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { PREMIUM_SERVICES } from "@/data/services";

// Premium, immersive "celestial dark" services section for the Home
// page. Deliberately contained to this section — the rest of the site
// stays on the light token set (see globals.css) — but built from the
// exact same brand hues (aqua + gold) rather than a new palette, in the
// spirit of the "dark cosmic" hero concept already referenced elsewhere
// in the codebase.
export function PremiumServices() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#0a1d19_0%,#0d2822_45%,#091815_100%)] py-24 sm:py-32">
      {/* atmosphere */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_0%,rgba(63,210,176,0.16),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_88%_100%,rgba(219,169,86,0.12),transparent_60%)]"
      />
      <StarField count={70} seed={42} className="opacity-70" />
      <div
        aria-hidden
        className="animate-float-slow pointer-events-none absolute -top-16 left-[6%] h-72 w-72 rounded-full bg-[#3fd2b0]/[0.12] blur-[100px]"
      />
      <div
        aria-hidden
        className="animate-float-slower pointer-events-none absolute -bottom-20 right-[4%] h-80 w-80 rounded-full bg-[#dba956]/[0.12] blur-[110px]"
      />

      <Container className="relative flex flex-col gap-14 sm:gap-16">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <span className="inline-flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gradient-to-r from-transparent to-[#c9963f]" />
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.32em] text-[#dba956]">
              Services
            </span>
            <span aria-hidden className="h-px w-8 bg-gradient-to-l from-transparent to-[#c9963f]" />
          </span>
          <h2 className="font-heading text-[32px] leading-[1.2] tracking-wide text-[#f6f0e4] sm:text-[44px]">
            Guidance for Your Space, Numbers &amp; Journey
          </h2>
          <p className="max-w-xl font-sans text-[17px] leading-relaxed text-[#f6f0e4]/70">
            Personalized Vastu and Numerology sessions designed to bring clarity, alignment, and intention
            to your everyday life.
          </p>
        </div>

        <FadeInStagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
          {PREMIUM_SERVICES.map((service, index) => (
            <FadeInStaggerItem key={service.slug} className={cn("h-full", index === 2 && "sm:col-span-2 lg:col-span-1")}>
              <ServiceCard service={service} index={index} />
            </FadeInStaggerItem>
          ))}
        </FadeInStagger>
      </Container>
    </section>
  );
}
