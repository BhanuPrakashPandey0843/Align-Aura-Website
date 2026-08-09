import type { Metadata } from "next";
import { Mountain, Droplets, Flame, Wind, Sparkles } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { PlaceholderSection } from "@/components/sections/PlaceholderSection";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Card, CardContent } from "@/components/ui/Card";
import { FadeIn } from "@/components/animations/FadeIn";
import { FadeInStagger, FadeInStaggerItem } from "@/components/animations/FadeInStagger";
import { buttonVariants } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Vedic Wisdom",
  description:
    "A sanctum of sacred insight — explore the Five Mahabhutas of Vastu Shastra and the planetary archetypes of Vedic Numerology.",
};

const MAHABHUTAS = [
  {
    icon: Mountain,
    sanskrit: "Prithvi",
    element: "Earth",
    description:
      "Offers grounding and stability, anchoring our lives in structure and support.",
  },
  {
    icon: Droplets,
    sanskrit: "Jal",
    element: "Water",
    description:
      "Brings fluidity and emotional resonance, guiding intuition and adaptability.",
  },
  {
    icon: Flame,
    sanskrit: "Agni",
    element: "Fire",
    description:
      "Ignites transformation and clarity, illuminating purpose and willpower.",
  },
  {
    icon: Wind,
    sanskrit: "Vayu",
    element: "Air",
    description:
      "Carries movement and breath, fostering communication and expansion.",
  },
  {
    icon: Sparkles,
    sanskrit: "Akash",
    element: "Space",
    description:
      "The subtlest of all, holding silence and potential — the spaciousness in which the other elements dance.",
  },
];

// Every Graha now carries a short trait line so the grid reads as one
// deliberate set rather than three "featured" cards among filler ones.
const GRAHAS = [
  { number: "1", sanskrit: "Surya", planet: "Sun", highlight: "Radiant, authoritative, purpose-driven." },
  { number: "2", sanskrit: "Chandra", planet: "Moon", highlight: "Sensitive, intuitive, emotionally attuned." },
  { number: "3", sanskrit: "Guru", planet: "Jupiter", highlight: "Expansive, wise, driven by growth." },
  { number: "4", sanskrit: "Rahu", planet: "Rahu", highlight: "Ambitious, unconventional, boundary-pushing." },
  { number: "5", sanskrit: "Budh", planet: "Mercury", highlight: "Analytical, quick-witted, communicative." },
  { number: "6", sanskrit: "Shukra", planet: "Venus", highlight: "Harmonious, artistic, drawn to beauty." },
  { number: "7", sanskrit: "Ketu", planet: "Ketu", highlight: "Introspective, detached, spiritually inclined." },
  { number: "8", sanskrit: "Shani", planet: "Saturn", highlight: "Disciplined, patient, deeply committed." },
  { number: "9", sanskrit: "Mangala", planet: "Mars", highlight: "Fiery, courageous, transformative." },
];

const TOPICS = [
  "Astrology & Birth Charts",
  "Ayurvedic Living",
  "Meditation & Mantra",
  "Sacred Texts",
  "Festivals & Rituals",
  "Numerology",
];

const RESOURCES = [
  {
    title: "The Bhagavad Gita",
    description: "A foundational dialogue on duty, purpose, and the nature of the self.",
  },
  {
    title: "The Upanishads",
    description: "Philosophical texts exploring consciousness and the nature of reality.",
  },
  {
    title: "Ayurveda: The Science of Self-Healing",
    description: "An accessible introduction to Ayurvedic principles and daily practice.",
  },
];

export default function VedicWisdomPage() {
  return (
    <>
      <Hero
        eyebrow="Vedic Wisdom"
        title="A sanctum of sacred insight"
        description="Welcome to the heart of Align Aura — a space where ancient knowledge breathes, and timeless truths illuminate your path. Vedic Wisdom is not a trend; it is a transmission. Here, we honor the subtle sciences that have guided seekers, sages, and architects of destiny for millennia."
      />

      {/* The Five Mahabhutas — Vastu */}
      <PlaceholderSection
        eyebrow="Vastu Shastra"
        title="The Five Mahabhutas: elemental harmony in Vastu"
        description="In Vastu Shastra, the architecture of space begins with the architecture of energy. The five Mahabhutas — Earth, Water, Fire, Air, and Space — are not metaphors. They are living forces, each with its own rhythm and spatial expression, whose balance within a dwelling shapes the flow of health, prosperity, and peace."
      >
        <div className="flex flex-col gap-10">
          <FadeInStagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {MAHABHUTAS.map(({ icon: Icon, sanskrit, element, description }) => (
              <FadeInStaggerItem key={sanskrit}>
                <Card className="h-full">
                  <CardContent className="flex h-full flex-col gap-4 p-7">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" aria-hidden />
                    </span>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-heading text-[22px] text-foreground">{sanskrit}</h3>
                      <span className="font-sans text-xs font-bold uppercase tracking-[0.15em] text-accent">
                        {element}
                      </span>
                    </div>
                    <p className="font-sans text-[15px] leading-relaxed text-muted-foreground">
                      {description}
                    </p>
                  </CardContent>
                </Card>
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>

          <FadeIn>
            <Card className="border border-accent/20 bg-primary/[0.04] shadow-none hover:translate-y-0 hover:shadow-none">
              <CardContent className="p-8 sm:p-10">
                <p className="font-heading text-[22px] leading-relaxed text-foreground sm:text-[26px]">
                  &ldquo;A Vastu-aligned space does not merely look beautiful — it feels alive. It
                  breathes with you, responds to you, and protects you. When these five forces
                  are harmonized through intentional design, the home becomes a sanctuary — not
                  just of shelter, but of soul.&rdquo;
                </p>
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </PlaceholderSection>

      {/* Planetary Archetypes — Vedic Numerology */}
      <section className="bg-muted/40 py-20 sm:py-28">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Vedic Numerology"
            title="Planetary archetypes in Vedic Numerology"
            description="In Vedic Numerology, numbers are not static — they are celestial echoes. Each digit carries the vibration of a planetary force, known as a Graha. These nine Grahas govern the rhythm of our lives, shaping personality, timing, and karmic unfolding."
          />

          <FadeInStagger className="grid gap-4 sm:grid-cols-3">
            {GRAHAS.map(({ number, sanskrit, planet, highlight }) => (
              <FadeInStaggerItem key={number}>
                <Card className="h-full">
                  <CardContent className="flex h-full flex-col gap-3 p-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-heading text-[17px]">
                        {number}
                      </span>
                      <div className="flex flex-col">
                        <span className="font-heading text-[18px] text-foreground">{sanskrit}</span>
                        <span className="font-sans text-xs uppercase tracking-[0.1em] text-muted-foreground">
                          {planet}
                        </span>
                      </div>
                    </div>
                    <p className="font-sans text-sm leading-relaxed text-muted-foreground">
                      {highlight}
                    </p>
                  </CardContent>
                </Card>
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>

          <FadeIn>
            <div className="flex flex-col gap-6 rounded-[20px] bg-card p-8 shadow-[0_8px_30px_rgba(18,36,30,0.06)] sm:p-10">
              <p className="font-sans text-[16px] leading-relaxed text-muted-foreground">
                Unlike Western numerology, which often flattens meaning into personality traits,
                Vedic Numerology is multidimensional. It considers planetary dignity, elemental
                interplay, and karmic timing. It is not a tool for prediction — it is a mirror for
                alignment.
              </p>
              <p className="font-heading text-[20px] leading-relaxed text-foreground sm:text-[22px]">
                At Align Aura, we read these numbers with reverence. Every consultation is a
                decoding of your soul&rsquo;s rhythm, a gentle unveiling of the cosmic blueprint
                you carry. Because when you understand your planetary frequencies, you no longer
                chase alignment — you embody it.
              </p>
            </div>
          </FadeIn>
        </Container>
      </section>

      <PlaceholderSection
        eyebrow="Browse"
        title="Explore by topic"
        description="Group teachings, practices, and articles by theme."
      >
        <FadeIn>
          <div className="flex flex-wrap gap-3">
            {TOPICS.map((topic) => (
              <span
                key={topic}
                className="rounded-full border border-border bg-card px-5 py-2.5 font-sans text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {topic}
              </span>
            ))}
          </div>
        </FadeIn>
      </PlaceholderSection>

      <section className="bg-muted/40 py-20 sm:py-28">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Go Deeper"
            title="Recommended resources"
            description="Curated texts and practices for those who want to study further."
          />
          <FadeInStagger className="grid gap-6 sm:grid-cols-3">
            {RESOURCES.map((resource) => (
              <FadeInStaggerItem key={resource.title}>
                <Card className="flex h-full flex-col justify-between p-7">
                  <div className="flex flex-col gap-3">
                    <h3 className="font-heading text-[22px] leading-snug text-foreground">
                      {resource.title}
                    </h3>
                    <p className="font-sans text-[15px] leading-relaxed text-muted-foreground">
                      {resource.description}
                    </p>
                  </div>
                  <span
                    className={buttonVariants({
                      variant: "ghost",
                      size: "sm",
                      className: "mt-6 w-fit px-0 text-primary hover:bg-transparent hover:underline",
                    })}
                  >
                    Read more &rarr;
                  </span>
                </Card>
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>
        </Container>
      </section>
    </>
  );
}
