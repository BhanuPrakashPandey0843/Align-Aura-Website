import Link from "next/link";
import { Container } from "@/components/common/Container";
import { StarField } from "@/components/common/StarField";
import { NumerologyMotif } from "@/components/common/ServiceMotifs";
import { FadeInStagger, FadeInStaggerItem } from "@/components/animations/FadeInStagger";
import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { PUBLIC_ROUTES } from "@/constants/routes";

// ============================================================
// Closing "Begin Your Journey" CTA — the last emotional beat of the Home
// page before the footer. Deliberately painted in the same dark-cosmic
// palette as PremiumServices/Footer (rather than the light theme used
// everywhere else) so this section and the footer read as one continuous
// atmosphere instead of a light panel suddenly cutting to a dark one.
// ============================================================

// Rudraksha-inspired soft-focus glyph — a large seed silhouette with
// faint meridian "mukhi" grooves (the ridged lines that run pole-to-pole
// on an actual rudraksha bead), rendered as thin line art rather than a
// literal photo/illustration. Blurred and set at very low opacity in the
// section background so it reads as a quiet atmospheric presence, not a
// picture pasted behind the text.
function RudrakshaGlow({ className }: { className?: string }) {
  const grooveCount = 9;
  return (
    <svg aria-hidden viewBox="0 0 400 400" className={cn("text-accent", className)} fill="none">
      <circle cx="200" cy="200" r="182" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <ellipse cx="200" cy="200" rx="182" ry="58" stroke="currentColor" strokeWidth="0.75" opacity="0.35" />
      {Array.from({ length: grooveCount }).map((_, i) => {
        const t = i / (grooveCount - 1);
        const angleDeg = -78 + t * 156;
        const bulge = 176 * Math.cos((angleDeg * Math.PI) / 180);
        const cx = 200 + bulge;
        const centerCloseness = 1 - Math.abs(t - 0.5) * 2;
        return (
          <path
            key={i}
            d={`M200 20 Q ${cx.toFixed(1)} 200 200 380`}
            stroke="currentColor"
            strokeWidth="1"
            opacity={0.3 + centerCloseness * 0.3}
          />
        );
      })}
      <circle cx="200" cy="200" r="9" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

// Abstract sacred-geometry glyph for the right side of the CTA —
// deliberately different in form, weight and palette from the left-side
// numerology diagram (three overlapping triangles instead of numbered
// nodes) so the two sides frame the content without mirroring each other.
function RadiantGeometryMotif({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 300 300" className={cn("overflow-visible", className)} fill="none">
      <circle cx="150" cy="150" r="120" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <circle cx="150" cy="150" r="86" stroke="currentColor" strokeWidth="1" strokeDasharray="1.5 7" opacity="0.55" />
      {[0, 60, 120].map((rotate) => (
        <path
          key={rotate}
          d="M150 60 L226 195 L74 195 Z"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.4"
          transform={`rotate(${rotate} 150 150)`}
        />
      ))}
      <circle cx="150" cy="150" r="34" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
      <circle cx="150" cy="150" r="6" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#0d2822_0%,#123e3d_70%,#123e3d_100%)] py-28 sm:py-32">
      {/* ---------------- background atmosphere ---------------- */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_15%,rgba(37,171,142,0.16),transparent_60%)]"
      />
      <div
        aria-hidden
        className="animate-glow-pulse pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_50%_105%,rgba(201,150,63,0.16),transparent_65%)]"
      />
      <StarField count={14} seed={91} className="opacity-60" />
      <div
        aria-hidden
        className="animate-float-slow pointer-events-none absolute -top-10 left-[4%] h-56 w-56 rounded-full bg-primary/[0.1] blur-[100px]"
      />
      <div
        aria-hidden
        className="animate-float-slower pointer-events-none absolute -bottom-16 right-[6%] h-64 w-64 rounded-full bg-accent/[0.1] blur-[110px]"
      />

      {/* Rudraksha — centered, soft-focus, barely-there */}
      <div
        aria-hidden
        className="animate-breathe pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 opacity-[0.16] blur-[6px] sm:h-[600px] sm:w-[600px]"
      >
        <RudrakshaGlow className="h-full w-full" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_minmax(0,640px)_1fr] lg:gap-6">
          {/* Left — numerology diagram */}
          <div
            aria-hidden
            className="pointer-events-none order-2 mx-auto h-24 w-24 opacity-[0.14] sm:h-32 sm:w-32 lg:order-1 lg:h-44 lg:w-44 lg:opacity-30"
          >
            <NumerologyMotif className="animate-spin-reverse-slow h-full w-full text-[#dba956]" />
          </div>

          {/* Center — the CTA itself */}
          <FadeInStagger
            className="order-1 flex flex-col items-center gap-7 text-center lg:order-2"
            staggerChildren={0.12}
          >
            <FadeInStaggerItem className="flex flex-col items-center gap-7">
              <span className="inline-flex w-fit items-center gap-3">
                <span aria-hidden className="h-px w-8 bg-gradient-to-r from-transparent to-[#c9963f]" />
                <span className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.32em] text-[#dba956]">
                  <span aria-hidden className="h-1 w-1 rounded-full bg-[#dba956]" />
                  Begin Your Journey
                </span>
                <span aria-hidden className="h-px w-8 bg-gradient-to-l from-transparent to-[#c9963f]" />
              </span>
            </FadeInStaggerItem>

            <FadeInStaggerItem>
              <h2 className="max-w-xl font-heading text-[34px] leading-[1.22] tracking-wide text-[#f6f0e4] sm:text-[46px]">
                Ready for a little more clarity?
              </h2>
            </FadeInStaggerItem>

            <FadeInStaggerItem>
              <p className="max-w-md font-sans text-[17px] leading-relaxed text-[#f6f0e4]/65">
                Book a session and take the first step toward guidance rooted in timeless Vedic
                wisdom.
              </p>
            </FadeInStaggerItem>

            <FadeInStaggerItem className="relative mt-2 flex flex-wrap justify-center gap-4">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 scale-150 bg-[radial-gradient(ellipse_60%_70%_at_50%_50%,rgba(37,171,142,0.16),transparent_70%)]"
              />
              <Link href={PUBLIC_ROUTES.contact} className={buttonVariants({ size: "lg" })}>
                Contact Us
              </Link>
              <Link
                href={PUBLIC_ROUTES.vedicWisdom}
                className={buttonVariants({
                  size: "lg",
                  variant: "outline",
                  className:
                    "border-[#dba956]/45 text-[#f6f0e4] hover:border-[#dba956] hover:bg-[#dba956]/10 hover:text-[#dba956]",
                })}
              >
                Vedic Wisdom
              </Link>
            </FadeInStaggerItem>
          </FadeInStagger>

          {/* Right — abstract sacred-geometry diagram */}
          <div
            aria-hidden
            className="pointer-events-none order-3 mx-auto h-24 w-24 opacity-[0.14] sm:h-32 sm:w-32 lg:h-44 lg:w-44 lg:opacity-30"
          >
            <RadiantGeometryMotif className="animate-spin-slower h-full w-full text-primary-light" />
          </div>
        </div>
      </Container>
    </section>
  );
}
