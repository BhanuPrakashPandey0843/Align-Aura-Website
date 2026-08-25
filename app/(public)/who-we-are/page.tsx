import type { Metadata } from "next";
import { Heart, ScrollText, Sparkles, Sprout } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { PlaceholderSection } from "@/components/sections/PlaceholderSection";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Card, CardContent } from "@/components/ui/Card";
import { FadeIn } from "@/components/animations/FadeIn";
import { FadeInStagger, FadeInStaggerItem } from "@/components/animations/FadeInStagger";

export const metadata: Metadata = {
  title: "Who We Are",
  description: "Learn about the people and philosophy behind Align Aura.",
};

// Sample content to preview the page filled in — replace with the real
// story, team bios, and photography once ready.
const TEAM = [
  {
    name: "Ananya Rao",
    role: "Founder & Lead Astrologer",
    bio: "15 years reading birth charts across three traditions, trained in Jyotish under her grandmother.",
  },
  {
    name: "Rohan Mehta",
    role: "Ayurvedic Practitioner",
    bio: "Certified in Ayurvedic medicine, focused on constitution-based diet and daily routine.",
  },
  {
    name: "Priya Nair",
    role: "Meditation & Wellness Guide",
    bio: "Trained in Vedic and mindfulness meditation, specializing in sustainable daily practice.",
  },
];

const VALUES = [
  {
    icon: ScrollText,
    title: "Tradition",
    description: "Every offering is rooted in authentic, time-tested Vedic teachings.",
  },
  {
    icon: Heart,
    title: "Compassion",
    description: "We meet every person with warmth, patience, and without judgment.",
  },
  {
    icon: Sparkles,
    title: "Integrity",
    description: "Honest, considered guidance — never one-size-fits-all answers.",
  },
  {
    icon: Sprout,
    title: "Growth",
    description: "We hold space for gradual, sustainable transformation, not quick fixes.",
  },
];

export default function WhoWeArePage() {
  return (
    <>
      <Hero
        eyebrow="Who We Are"
        title="The story and people behind Align Aura"
        description="An introduction to our founders, philosophy, and the tradition we draw from."
      />

      <PlaceholderSection eyebrow="Our Story" title="How Align Aura began">
        <FadeIn>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div className="gradient-border relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-gradient-to-br from-muted to-border/60">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(37,171,142,0.2),transparent_60%)]" />
            </div>
            <div className="flex flex-col gap-5">
              <p className="font-sans text-[17px] leading-relaxed text-muted-foreground">
                We spend so much effort improving our lives: investing in wellness, refining
                routines, upgrading our habits, and working toward better health, careers, and
                relationships. Yet the spaces we live in and the numerical patterns we&rsquo;re
                born with influence us just as consistently as the choices we make.
              </p>
              <p className="font-sans text-[17px] leading-relaxed text-muted-foreground">
                Align Aura works with two long-standing Vedic sciences: Vastu Shastra, which
                studies how spatial layout and directional flow of your home/office affect daily
                experience, and Vedic Numerology or Ank Shastra, which interprets the patterns in
                your birth date. These systems come from centuries of observation in architecture,
                astronomy, and human behaviour: practical frameworks designed to help people live
                in environments that support their goals.
              </p>
              <p className="font-sans text-[17px] leading-relaxed text-muted-foreground">
                At Align Aura, we help you understand the subtle forces already influencing your
                everyday life and offer clear, actionable adjustments that strengthen the future
                you&rsquo;re working toward, backed by professional certifications and training.
              </p>
            </div>
          </div>
        </FadeIn>
      </PlaceholderSection>

      <section className="bg-muted/40 py-20 sm:py-28">
        <Container>
          <FadeIn>
            <Card className="border border-accent/20 bg-primary/[0.04] shadow-none hover:translate-y-0 hover:shadow-none">
              <CardContent className="p-8 text-center sm:p-12">
                <p className="mx-auto max-w-3xl font-heading text-[22px] leading-relaxed text-foreground sm:text-[28px]">
                  &ldquo;We don&rsquo;t offer predictions. We offer a mirror — a way to see your
                  own patterns clearly enough to make better choices for yourself.&rdquo;
                </p>
                <p className="mt-5 font-sans text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                  Ananya Rao, Founder
                </p>
              </CardContent>
            </Card>
          </FadeIn>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Our People"
            title="Meet the team"
            description="The practitioners guiding Align Aura's work day to day."
          />
          <FadeInStagger className="grid gap-8 sm:grid-cols-3">
            {TEAM.map((member) => (
              <FadeInStaggerItem key={member.name}>
                <Card className="h-full p-8 text-center">
                  <div className="mx-auto h-24 w-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20" />
                  <h3 className="mt-5 font-heading text-[22px] text-foreground">{member.name}</h3>
                  <p className="mt-1 font-sans text-sm font-semibold text-primary-light">{member.role}</p>
                  <p className="mt-3 font-sans text-[14px] leading-relaxed text-muted-foreground">
                    {member.bio}
                  </p>
                </Card>
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>
        </Container>
      </section>

      <PlaceholderSection
        eyebrow="Our Values"
        title="What we stand for"
        description="The principles that guide every session and offering."
        tint
      >
        <FadeInStagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ icon: Icon, title, description }) => (
            <FadeInStaggerItem key={title}>
              <Card className="h-full">
                <CardContent className="flex h-full flex-col gap-4 p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" aria-hidden />
                  </span>
                  <h3 className="font-heading text-[20px] text-foreground">{title}</h3>
                  <p className="font-sans text-[15px] leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </CardContent>
              </Card>
            </FadeInStaggerItem>
          ))}
        </FadeInStagger>
      </PlaceholderSection>
    </>
  );
}
