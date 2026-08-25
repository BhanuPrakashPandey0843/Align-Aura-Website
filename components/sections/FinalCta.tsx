import Link from "next/link";
import { Container } from "@/components/common/Container";
import { StarField } from "@/components/common/StarField";
import { RudrakshaMotif } from "@/components/common/RudrakshaMotif";
import { BeadDivider } from "@/components/blog/BeadDivider";
import { FadeIn } from "@/components/animations/FadeIn";
import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { PUBLIC_ROUTES } from "@/constants/routes";

// ============================================================
// Closing "Begin Your Journey" section — the final chapter of the Home
// page before the footer. A single centered "Contact Us" gateway (the
// Vedic Wisdom pitch that used to live alongside it was consolidated
// into the WisdomPreview section above, which already carries the full
// articles experience — keeping this section from repeating it). The
// background is the Hero's exact treatment — same white base, same
// radial aqua wash, same faint geometric overlay — carried straight
// down the page rather than an unrelated palette, and it only deepens
// into the Footer's dark teal in the empty space *below* the content,
// so the handoff between sections is a gradient, not a jump.
// ============================================================

// Radiating light-burst glyph — thin spokes and two soft arcs. Warm/gold
// so it reads as invitation and light rather than a diagram to study.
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

// Rudraksha-inspired soft-focus glyph now lives in
// components/common/RudrakshaMotif.tsx so the legal pages can share it.

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32">
      {/* ---------------- Hero's exact background treatment ---------------- */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_0%,rgba(37,171,142,0.08),transparent_60%)]"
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
      {/* A quiet warm wash behind the invitation, echoing the Contact
          Us CTA without breaking from the Hero's palette. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_35%,rgba(156,117,48,0.05),transparent_60%)]"
      />

      <StarField count={16} seed={77} className="opacity-40" />

      {/* Rudraksha — centered behind the divider, barely-there */}
      <div
        aria-hidden
        className="animate-breathe pointer-events-none absolute left-1/2 top-[58%] hidden h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 opacity-[0.07] blur-[8px] lg:block xl:h-[520px] xl:w-[520px]"
      >
        <RudrakshaMotif className="h-full w-full" />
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

        {/* ---------------- Contact Us ---------------- */}
        <FadeIn
          delay={0.1}
          y={20}
          className="group/contact relative mx-auto mt-16 flex max-w-xl flex-col items-center gap-5 text-center lg:mt-20"
        >
          <div
            aria-hidden
            className="animate-glow-pulse pointer-events-none absolute left-1/2 top-[-4rem] hidden h-72 w-72 -translate-x-1/2 text-accent opacity-[0.14] transition-opacity duration-700 group-hover/contact:opacity-28 lg:block"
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
      </Container>
    </section>
  );
}
