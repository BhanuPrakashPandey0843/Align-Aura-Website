import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Card, CardContent } from "@/components/ui/Card";
import { FadeIn } from "@/components/animations/FadeIn";
import { FadeInStagger, FadeInStaggerItem } from "@/components/animations/FadeInStagger";

// Sample content — replace with the real story, team bios, and
// photography once ready. Carried over from the former /who-we-are page.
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

export function AboutDeepDive() {
  return (
    <>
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
    </>
  );
}
