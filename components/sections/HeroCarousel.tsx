"use client";

import * as React from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import { Container } from "@/components/common/Container";
import { StarField } from "@/components/common/StarField";
import { Constellation } from "@/components/common/Constellation";
import { buttonVariants } from "@/components/ui/Button";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export interface HeroSlide {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  motif: "mandala" | "constellation" | "lotus" | "arch";
}

export interface HeroCarouselProps {
  slides: HeroSlide[];
  /** Autoplay interval in ms. */
  interval?: number;
}

const AUTOPLAY_MS_DEFAULT = 6500;

export function HeroCarousel({ slides, interval = AUTOPLAY_MS_DEFAULT }: HeroCarouselProps) {
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [isHovering, setIsHovering] = React.useState(false);
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const isVisibleRef = React.useRef(true);

  const scrollTo = React.useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);
  const scrollPrev = React.useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = React.useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  // Track selected slide.
  React.useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  // Autoplay — paused on hover/focus, disabled entirely for reduced motion,
  // and only running while the hero is actually in view.
  React.useEffect(() => {
    if (!emblaApi || prefersReducedMotion || isHovering) return;
    const id = window.setInterval(() => {
      if (isVisibleRef.current) emblaApi.scrollNext();
    }, interval);
    return () => window.clearInterval(id);
  }, [emblaApi, prefersReducedMotion, isHovering, interval, selectedIndex]);

  // Only autoplay while scrolled into view.
  React.useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Keyboard navigation (left/right arrows) while the hero is in view,
  // ignoring keystrokes aimed at form fields elsewhere on the page.
  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!isVisibleRef.current) return;
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (event.key === "ArrowLeft") scrollPrev();
      if (event.key === "ArrowRight") scrollNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [scrollPrev, scrollNext]);

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="relative h-[88svh] min-h-[560px] w-full overflow-hidden bg-background sm:h-[90svh] lg:h-[94svh] lg:max-h-[880px]"
      aria-roledescription="carousel"
      aria-label="Align Aura highlights"
    >
      <div className="h-full overflow-hidden" ref={emblaRef}>
        <div className="flex h-full">
          {slides.map((slide, index) => (
            <div key={slide.title} className="relative h-full w-full shrink-0 grow-0 basis-full">
              <SlideScene motif={slide.motif} />

              <Container className="relative z-10 flex h-full items-end pb-16 sm:pb-20 lg:pb-24">
                <AnimatePresence mode="wait">
                  {selectedIndex === index && (
                    <motion.div
                      key={slide.title}
                      initial={{ opacity: 0, y: 22 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      className="flex max-w-xl flex-col gap-6 rounded-[28px] bg-background/70 p-6 shadow-[var(--shadow-elevated)] backdrop-blur-md sm:p-8 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-0"
                    >
                      <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/[0.08] px-4 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                        <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />
                        {slide.eyebrow}
                      </span>
                      <h1 className="font-heading text-[34px] leading-[1.16] tracking-wide text-foreground sm:text-[46px] lg:text-[58px]">
                        {slide.title}
                      </h1>
                      <p className="max-w-lg font-sans text-base leading-[1.75] text-muted-foreground sm:text-lg">
                        {slide.description}
                      </p>
                      <div className="mt-1 flex flex-wrap gap-4">
                        <Link href={slide.primaryCta.href} className={buttonVariants({ size: "lg" })}>
                          {slide.primaryCta.label}
                        </Link>
                        {slide.secondaryCta && (
                          <Link
                            href={slide.secondaryCta.href}
                            className={buttonVariants({ size: "lg", variant: "secondary" })}
                          >
                            {slide.secondaryCta.label}
                          </Link>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Container>
            </div>
          ))}
        </div>
      </div>

      {/* Prev / next controls */}
      <div className="pointer-events-none absolute inset-x-0 bottom-8 z-20 hidden items-center justify-end sm:flex">
        <Container className="flex items-center justify-end gap-3">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={scrollPrev}
            className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-border-strong bg-background/80 text-foreground shadow-[var(--shadow-elevated)] backdrop-blur-md ease-premium transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-light hover:text-primary-light"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={scrollNext}
            className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-border-strong bg-background/80 text-foreground shadow-[var(--shadow-elevated)] backdrop-blur-md ease-premium transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-light hover:text-primary-light"
          >
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
        </Container>
      </div>

      {/* Dot indicators with per-dot autoplay progress */}
      <div className="absolute inset-x-0 bottom-6 z-20 flex items-center justify-center gap-2.5 sm:bottom-8">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            aria-label={`Go to slide ${index + 1}: ${slide.title}`}
            aria-current={selectedIndex === index}
            onClick={() => scrollTo(index)}
            className="group relative h-2 overflow-hidden rounded-full bg-foreground/15 transition-all duration-500 ease-out"
            style={{ width: selectedIndex === index ? 34 : 8 }}
          >
            {selectedIndex === index && !prefersReducedMotion && !isHovering && (
              <motion.span
                key={`${slide.title}-${selectedIndex}`}
                aria-hidden
                className="absolute inset-y-0 left-0 rounded-full bg-accent"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: interval / 1000, ease: "linear" }}
              />
            )}
            {selectedIndex === index && (isHovering || prefersReducedMotion) && (
              <span aria-hidden className="absolute inset-0 rounded-full bg-accent" />
            )}
          </button>
        ))}
      </div>

      {/* Scroll cue */}
      {!prefersReducedMotion && (
        <div
          aria-hidden
          className="animate-float-slow pointer-events-none absolute bottom-20 left-1/2 z-10 hidden -translate-x-1/2 text-foreground/40 sm:bottom-24 lg:block"
        >
          <ChevronDown className="h-5 w-5" />
        </div>
      )}
    </section>
  );
}

/* ============================================================
   Slide scenes — light, on-brand full-bleed backdrops built from the
   existing token set (soft aqua/gold washes, star flecks, line-art
   motifs) instead of stock photography, so the carousel is production
   ready without any external image dependency.
   ============================================================ */

function SlideScene({ motif }: { motif: HeroSlide["motif"] }) {
  return (
    <div className="absolute inset-0 -z-10">
      <div className="noise-overlay absolute inset-0 bg-background" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_78%_18%,rgba(37,171,142,0.14),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_20%_85%,rgba(156,117,48,0.1),transparent_60%)]"
      />
      <StarField count={50} seed={motif.length * 13} />

      <div className="absolute inset-0 flex items-center justify-end opacity-90">
        <div className="relative h-[70%] w-[70%] max-w-[640px] sm:h-[80%] sm:w-[55%] lg:h-[86%] lg:w-[46%]">
          {motif === "mandala" && <MandalaMotif />}
          {motif === "constellation" && <ConstellationMotif />}
          {motif === "lotus" && <LotusMotif />}
          {motif === "arch" && <ArchMotif />}
        </div>
      </div>

      {/* soft scrim so the text block always has a calm field to sit on */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-[70%] bg-gradient-to-r from-background via-background/70 to-transparent sm:w-[55%]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background/90 via-background/30 to-transparent"
      />
    </div>
  );
}

function MandalaMotif() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full animate-spin-slower text-accent">
      <circle cx="200" cy="200" r="170" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.25" />
      <circle cx="200" cy="200" r="130" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 8" opacity="0.4" />
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (Math.PI / 12) * i;
        const inner = 60;
        const outer = i % 2 === 0 ? 150 : 110;
        return (
          <line
            key={i}
            x1={200 + Math.cos(angle) * inner}
            y1={200 + Math.sin(angle) * inner}
            x2={200 + Math.cos(angle) * outer}
            y2={200 + Math.sin(angle) * outer}
            stroke="currentColor"
            strokeWidth="1.2"
            opacity="0.5"
          />
        );
      })}
      <circle cx="200" cy="200" r="46" fill="none" className="text-primary" stroke="currentColor" strokeWidth="1.4" opacity="0.7" />
      <circle cx="200" cy="200" r="14" className="text-primary" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

function ConstellationMotif() {
  return (
    <div className="relative h-full w-full">
      <Constellation className="h-full w-full opacity-80" />
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full text-primary">
        <circle cx="200" cy="150" r="90" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="1.5 6" opacity="0.4" />
      </svg>
    </div>
  );
}

function LotusMotif() {
  const petals = 10;
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full text-accent">
      <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.18" />
      {Array.from({ length: petals }).map((_, i) => {
        const angle = (360 / petals) * i;
        return (
          <path
            key={i}
            d="M200 200 C 185 140, 185 90, 200 40 C 215 90, 215 140, 200 200 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            opacity="0.55"
            transform={`rotate(${angle} 200 200)`}
          />
        );
      })}
      <circle cx="200" cy="200" r="60" fill="none" className="text-primary" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
      <circle cx="200" cy="200" r="18" className="text-primary" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

function ArchMotif() {
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full text-primary">
      <path
        d="M60 480 V220 A140 140 0 0 1 340 220 V480"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        opacity="0.4"
      />
      <path
        d="M96 480 V225 A104 104 0 0 1 304 225 V480"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="2 8"
        opacity="0.5"
      />
      <path
        d="M132 480 V232 A68 68 0 0 1 268 232 V480"
        fill="none"
        className="text-accent"
        stroke="currentColor"
        strokeWidth="1.4"
        opacity="0.6"
      />
      {Array.from({ length: 7 }).map((_, i) => (
        <circle key={i} cx={200} cy={112 - i * 14} r={1.6} fill="currentColor" opacity={0.5 - i * 0.05} />
      ))}
    </svg>
  );
}
