import type { Metadata } from "next";
import Link from "next/link";
import { Star, Leaf, Flame, Compass, ShieldCheck, Clock3, MessageCircleHeart } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { PlaceholderSection } from "@/components/sections/PlaceholderSection";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Card, CardContent } from "@/components/ui/Card";
import { FaqAccordion } from "@/components/common/FaqAccordion";
import { FadeIn } from "@/components/animations/FadeIn";
import { FadeInStagger, FadeInStaggerItem } from "@/components/animations/FadeInStagger";
import { buttonVariants } from "@/components/ui/Button";
import { PUBLIC_ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: "What We Offer",
  description: "Explore Align Aura's services, consultations, and offerings.",
};

// Sample content to preview the page filled in — replace with real
// offerings, pricing, and FAQ copy through the CMS once ready.
const SERVICES = [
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
  {
    icon: Compass,
    title: "Numerology Session",
    description: "Understand the patterns and energies shaping your life through numbers.",
    price: "From $85",
  },
];

const STEPS = [
  { number: "01", title: "Book", description: "Choose your offering and pick a time that works for you." },
  { number: "02", title: "Consult", description: "Meet one-on-one, in person or virtually, for your session." },
  { number: "03", title: "Receive Guidance", description: "Walk away with clear, actionable insight and next steps." },
  { number: "04", title: "Ongoing Support", description: "Follow-up resources and check-ins to support your journey." },
];

const ASSURANCES = [
  {
    icon: ShieldCheck,
    title: "Confidential, always",
    description: "Every session is private. What's shared stays between you and your practitioner.",
  },
  {
    icon: Clock3,
    title: "Flexible scheduling",
    description: "Reschedule or cancel up to 24 hours ahead, no charge, no questions asked.",
  },
  {
    icon: MessageCircleHeart,
    title: "Not sure where to start?",
    description: "Reach out and we'll recommend the right offering for what you're navigating.",
  },
];

const FAQS = [
  {
    question: "How long does a session typically last?",
    answer:
      "Most sessions run 60–90 minutes, depending on the offering. You'll see exact durations when booking.",
  },
  {
    question: "Do I need any prior knowledge of Vedic astrology?",
    answer: "Not at all. Every session is explained in plain, accessible language — no prior study needed.",
  },
  {
    question: "Are sessions available online?",
    answer: "Yes, all offerings are available both in person and via video call, whichever you prefer.",
  },
  {
    question: "What's your cancellation policy?",
    answer: "You can reschedule or cancel up to 24 hours before your session at no charge.",
  },
];

export default function WhatWeOfferPage() {
  return (
    <>
      <Hero
        eyebrow="What We Offer"
        title="Services and offerings for every step of the journey"
        description="A clear overview of consultations, courses, and offerings available."
      />

      <PlaceholderSection
        eyebrow="Offerings"
        title="Our services"
        description="Each session is tailored to where you are and what you're seeking."
      >
        <FadeInStagger className="grid gap-6 sm:grid-cols-2">
          {SERVICES.map(({ icon: Icon, title, description, price, featured }) => (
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
      </PlaceholderSection>

      <section className="bg-muted/40 py-20 sm:py-28">
        <Container className="flex flex-col gap-14">
          <SectionHeading
            eyebrow="Process"
            title="How it works"
            description="From booking to ongoing support, here's what to expect."
          />
          <FadeInStagger className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* connecting line across the row on large screens, reinforces the sequence */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-border-strong to-transparent lg:block"
            />
            {STEPS.map((step) => (
              <FadeInStaggerItem key={step.number} className="relative flex flex-col gap-3">
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-accent/40 bg-background font-heading text-lg text-accent">
                  {step.number}
                </span>
                <h3 className="font-heading text-[22px] text-foreground">{step.title}</h3>
                <p className="font-sans text-[15px] leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <FadeInStagger className="grid gap-6 sm:grid-cols-3">
            {ASSURANCES.map(({ icon: Icon, title, description }) => (
              <FadeInStaggerItem key={title} className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-border bg-card/40 p-7">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" aria-hidden />
                </span>
                <h3 className="font-heading text-[18px] text-foreground">{title}</h3>
                <p className="font-sans text-sm leading-relaxed text-muted-foreground">{description}</p>
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Questions"
            title="Frequently asked questions"
            description="Answers to what we hear most often about offerings, pricing, and scheduling."
          />
          <FadeIn>
            <div className="mx-auto max-w-2xl">
              <FaqAccordion items={FAQS} />
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
