import Link from "next/link";
import { Container } from "@/components/common/Container";
import { StarField } from "@/components/common/StarField";
import { BeadDivider } from "@/components/blog/BeadDivider";
import { FadeIn } from "@/components/animations/FadeIn";
import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { PUBLIC_ROUTES } from "@/constants/routes";

// ============================================================
// Closing "Begin Your Journey" section — the final chapter of the Home
// page before the footer, split into two gateways: Vedic Wisdom (the
// knowledge path) on the left, Contact Us (the personal path) on the
// right. The background is the Hero's exact treatment — same white
// base, same radial aqua wash, same faint geometric overlay — carried
// straight down the page rather than an unrelated palette, and it only
// deepens into the Footer's dark teal in the empty space *below* the
// content, so the handoff between sections is a gradient, not a jump.
// ============================================================

// Sacred-geometry glyph for the Vedic Wisdom side — concentric rings,
// a dashed orbit, and three overlapping triangles. Cooler/teal so it
// reads as calm, architectural, intellectual.
function GeometryMotif({ className }: { className?: string }) {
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

// Radiating light-burst glyph for the Contact Us side — thin spokes and
// two soft arcs, no orbiting geometry. Warmer/gold so it reads as
// invitation and light rather than a diagram to study.
function LightBurstMotif({ className }: { className?: string }) {
  const spokeCount = 16;
  return (
    <svg aria-hidden viewBox="0 0 300 300" className={cn("overflow-visible", className)} fill="none">
      <circle cx="150" cy="150" r="112" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      <circle cx="150" cy="150" r="70" stroke="currentColor" strokeWidth="1" strokeDasharray="0.5 6" opacity="0.5" />
      {Array.from({ length: spokeCount }).map((_, i) => {
        const angle = (2 * Math.PI * i) / spokeCount;
        const inner = 46;
        const outer = i % 2 === 0 ? 132 : 118;
        const x1 = 150 + Math.cos(angle) * inner;
        const y1 = 150 + Math.sin(angle) * inner;
        const x2 = 150 + Math.cos(angle) * outer;
        const y2 = 150 + Math.sin(angle) * outer;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth="1"
            opacity={i % 2 === 0 ? 0.55 : 0.3}
          />
        );
      })}
      <circle cx="150" cy="150" r="30" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
      <circle cx="150" cy="150" r="6" fill="currentColor" opacity="0.9" />
    </svg>
  );
}

// Rudraksha-inspired soft-focus glyph — a large seed silhouette with
// faint meridian "mukhi" grooves, rendered as thin line art. Used here
// as a barely-there atmospheric presence behind the divider, shared by
// both halves rather than claimed by either one.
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

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32">
      {/* ---------------- Hero's exact background treatment ---------------- */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_82%_0%,rgba(37,171,142,0.08),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 50%, rgba(37,171,142,0.1) 0%, transparent 50%),
            repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(37,171,142,0.05) 2px, rgba(37,171,142,0.05) 4px)
          `,
        }}
      />
      {/* A quiet warm wash toward the Contact side, echoing the invitation
          without breaking from the Hero's palette. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_82%_35%,rgba(156,117,48,0.05),transparent_60%)]"
      />

      <StarField count={16} seed={77} className="opacity-40" />

      {/* Rudraksha — centered behind the divider, barely-there */}
      <div
        aria-hidden
        className="animate-breathe pointer-events-none absolute left-1/2 top-[58%] hidden h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 opacity-[0.07] blur-[8px] lg:block xl:h-[520px] xl:w-[520px]"
      >
        <RudrakshaGlow className="h-full w-full" />
      </div>

      <Container className="relative">
        {/* Eyebrow */}
        <FadeIn className="flex flex-col items-center gap-5 text-center">
          <span className="inline-flex w-fit items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gradient-to-r from-transparent to-accent/70" />
            <span className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.32em] text-accent">
              <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />
              Begin Your Journey
            </span>
            <span aria-hidden className="h-px w-8 bg-gradient-to-l from-transparent to-accent/70" />
          </span>
          <BeadDivider delay={0.1} />
        </FadeIn>

        {/* Two-path split */}
        <div className="relative mt-16 grid gap-16 lg:mt-20 lg:grid-cols-2 lg:gap-0">
          {/* Center divider — desktop only, thin gold line + glow point */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-2 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-border-strong to-transparent lg:block"
          >
            <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_14px_3px_rgba(156,117,48,0.35)]" />
          </div>

          {/* ---------------- LEFT — Vedic Wisdom ---------------- */}
          <FadeIn
            y={20}
            className="group/vedic relative flex flex-col items-center gap-5 text-center lg:items-start lg:pr-16 lg:text-left"
          >
            <div
              aria-hidden
              className="animate-spin-slower pointer-events-none absolute -left-24 -top-16 hidden h-72 w-72 text-primary opacity-[0.12] transition-opacity duration-700 group-hover/vedic:opacity-25 lg:block"
            >
              <GeometryMotif className="h-full w-full" />
            </div>

            <span className="relative inline-flex items-center gap-2.5 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-primary-light">
              <span aria-hidden className="h-1 w-1 rounded-full bg-primary-light" />
              Vedic Wisdom
              <span
                aria-hidden
                className="h-px w-5 bg-primary-light/60 opacity-0 transition-opacity duration-500 group-hover/vedic:opacity-100"
              />
            </span>

            <h3 className="relative max-w-sm font-heading text-[30px] leading-[1.2] text-foreground sm:text-[36px]">
              Ancient knowledge.
              <br />A modern perspective.
            </h3>

            <p className="relative max-w-sm font-sans text-[16px] leading-relaxed text-muted-foreground">
              Explore the timeless principles behind Vedic wisdom, energy, space and alignment.
            </p>

            <Link
              href={PUBLIC_ROUTES.vedicWisdom}
              className={cn("group/cta relative mt-1", buttonVariants({ variant: "secondary", size: "lg" }))}
            >
              Explore Vedic Wisdom
              <span aria-hidden className="inline-block transition-transform duration-300 group-hover/cta:translate-x-1">
                →
              </span>
            </Link>
          </FadeIn>

          {/* Mobile-only separator between the two stacked paths */}
          <div aria-hidden className="section-divider lg:hidden" />

          {/* ---------------- RIGHT — Contact Us ---------------- */}
          <FadeIn
            delay={0.1}
            y={20}
            className="group/contact relative flex flex-col items-center gap-5 text-center lg:items-start lg:pl-16 lg:text-left"
          >
            <div
              aria-hidden
              className="animate-glow-pulse pointer-events-none absolute -right-24 -top-16 hidden h-72 w-72 text-accent opacity-[0.14] transition-opacity duration-700 group-hover/contact:opacity-28 lg:block"
            >
              <LightBurstMotif className="h-full w-full" />
            </div>

            <span className="relative inline-flex items-center gap-2.5 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-accent">
              <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />
              Personal Guidance
              <span
                aria-hidden
                className="h-px w-5 bg-accent/60 opacity-0 transition-opacity duration-500 group-hover/contact:opacity-100"
              />
            </span>

            <h3 className="relative max-w-sm font-heading text-[30px] leading-[1.2] text-foreground sm:text-[36px]">
              Ready for a little more clarity?
            </h3>

            <p className="relative max-w-sm font-sans text-[16px] leading-relaxed text-muted-foreground">
              Book a session and take the first step toward guidance rooted in timeless Vedic
              wisdom.
            </p>

            <Link
              href={PUBLIC_ROUTES.contact}
              className={cn("group/cta relative mt-1", buttonVariants({ variant: "primary", size: "lg" }))}
            >
              Contact Us
              <span aria-hidden className="inline-block transition-transform duration-300 group-hover/cta:translate-x-1">
                →
              </span>
            </Link>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
