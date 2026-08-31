"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Container } from "@/components/common/Container";
import { ZodiacRing } from "@/components/common/ZodiacRing";
import { HeroMedia } from "@/components/sections/HeroMedia";
import { buttonVariants } from "@/components/ui/Button";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useLenis } from "lenis/react";
import { scrollToSection } from "@/lib/scrollToSection";
import { SECTION_IDS } from "@/constants/sections";
import type { HeroSlide } from "@/components/sections/HeroCarousel";

export interface HomeHeroProps {
  slides: HeroSlide[];
  /** Autoplay interval in ms. */
  interval?: number;
}

const AUTOPLAY_MS_DEFAULT = 6500;

export function HomeHero({ slides, interval = AUTOPLAY_MS_DEFAULT }: HomeHeroProps) {
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const lenis = useLenis();
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [isHovering, setIsHovering] = React.useState(false);
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const isVisibleRef = React.useRef(true);

  const scrollTo = React.useCallback(
    (index: number) => setSelectedIndex(((index % slides.length) + slides.length) % slides.length),
    [slides.length]
  );
  const scrollPrev = React.useCallback(() => scrollTo(selectedIndex - 1), [scrollTo, selectedIndex]);
  const scrollNext = React.useCallback(() => scrollTo(selectedIndex + 1), [scrollTo, selectedIndex]);

  // Autoplay — paused on hover, disabled for reduced motion, only while in view.
  React.useEffect(() => {
    if (prefersReducedMotion || isHovering || slides.length <= 1) return;
    const id = window.setInterval(() => {
      if (isVisibleRef.current) setSelectedIndex((i) => (i + 1) % slides.length);
    }, interval);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion, isHovering, interval, slides.length]);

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

  React.useEffect(() => {
    if (slides.length <= 1) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (!isVisibleRef.current) return;
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (event.key === "ArrowLeft") scrollPrev();
      if (event.key === "ArrowRight") scrollNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [scrollPrev, scrollNext, slides.length]);

  const slide = slides[selectedIndex];

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="relative overflow-hidden bg-white pb-14 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24"
      aria-roledescription={slides.length > 1 ? "carousel" : undefined}
      aria-label="Align Aura highlights"
    >
      {/* Soft medical gradient background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_82%_0%,rgba(37,171,142,0.08),transparent_60%)]"
      />

      {/* Subtle geometric pattern overlay */}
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

      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 xl:gap-16">
          {/* Left Column - Content */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.title}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex max-w-2xl flex-col gap-5"
              >
                <h1 className="font-heading text-[34px] leading-[1.12] tracking-tight text-foreground sm:text-[46px] lg:text-[60px]">
                  {slide.title}
                </h1>

                <p className="max-w-xl font-sans text-base leading-[1.7] text-muted-foreground sm:text-lg">
                  {slide.description}
                </p>

                <div className="mt-1 flex flex-wrap items-center gap-4">
                  <Link
                    href={slide.primaryCta.href}
                    onClick={(e) => {
                      if (slide.primaryCta.href === `/#${SECTION_IDS.offer}` || slide.primaryCta.href === `#${SECTION_IDS.offer}`) {
                        e.preventDefault();
                        scrollToSection(SECTION_IDS.offer, lenis);
                      }
                    }}
                    className={buttonVariants({
                      size: "lg",
                      className: "rounded-full bg-accent px-8 hover:bg-accent/90",
                    })}
                  >
                    {slide.primaryCta.label}
                  </Link>
                  {slide.secondaryCta && (
                    <Link
                      href={slide.secondaryCta.href}
                      className={buttonVariants({
                        size: "lg",
                        variant: "ghost",
                        className: "rounded-full text-foreground/70 hover:text-accent hover:bg-accent/5",
                      })}
                    >
                      {slide.secondaryCta.label}
                      <span className="ml-2" aria-hidden>→</span>
                    </Link>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            {slides.length > 1 && (
              <div className="mt-6 flex items-center gap-3">
                {slides.map((s, index) => (
                  <button
                    key={s.title}
                    type="button"
                    aria-label={`Go to slide ${index + 1}: ${s.title}`}
                    aria-current={selectedIndex === index}
                    onClick={() => scrollTo(index)}
                    className="group relative h-1.5 overflow-hidden rounded-full transition-all duration-500 ease-out"
                    style={{
                      width: selectedIndex === index ? 32 : 8,
                      backgroundColor: selectedIndex === index ? "var(--accent)" : "rgba(156,117,48,0.22)",
                    }}
                  >
                    {selectedIndex === index && !prefersReducedMotion && !isHovering && (
                      <motion.span
                        key={`${s.title}-${selectedIndex}`}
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
            )}
          </div>

          {/* Right Column - Media */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[520px] lg:max-w-[580px]">
              <div className="absolute inset-6 rounded-[32px] bg-accent/8 blur-3xl" />
              <HeroMedia className="relative z-10" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}