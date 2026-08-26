import Link from "next/link";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FadeIn } from "@/components/animations/FadeIn";
import { buttonVariants } from "@/components/ui/Button";
import { PUBLIC_ROUTES } from "@/constants/routes";

const WISDOM_PILLARS = [
  {
    title: "Vastu for everyday living",
    description:
      "Simple adjustments to layout, flow, and energy can support calmer routines and more intentional spaces.",
  },
  {
    title: "Numerology for self-understanding",
    description:
      "Patterns in your birth date can illuminate strengths, timing, and decisions that deserve more clarity.",
  },
  {
    title: "Intentional guidance",
    description:
      "The goal is not fear or prediction — it is practical insight that helps you live with greater awareness.",
  },
];

export function WisdomDeepDive() {
  return (
    <section className="bg-muted/30 py-20 sm:py-28">
      <Container className="flex flex-col gap-10">
        <FadeIn>
          <SectionHeading
            eyebrow="Vedic Wisdom"
            title="Deepen your understanding of alignment"
            description="Explore the principles behind the work of Align Aura and how they can guide your decisions, habits, and spaces."
          />
        </FadeIn>

        <div className="grid gap-6 md:grid-cols-3">
          {WISDOM_PILLARS.map(({ title, description }) => (
            <FadeIn key={title} className="h-full">
              <div className="flex h-full flex-col gap-4 rounded-[var(--radius-card)] border border-border bg-card p-7 shadow-[var(--shadow-soft)]">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                  {title.charAt(0)}
                </div>
                <h3 className="font-heading text-[22px] text-foreground">{title}</h3>
                <p className="font-sans text-[15px] leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mx-auto">
          <Link
            href={PUBLIC_ROUTES.blog}
            className={buttonVariants({ variant: "outline", size: "lg", className: "w-fit" })}
          >
            Explore the journal
          </Link>
        </FadeIn>
      </Container>
    </section>
  );
}
