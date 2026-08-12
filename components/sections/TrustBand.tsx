import { Users, Star, Clock3, Globe2 } from "lucide-react";
import { Container } from "@/components/common/Container";
import { FadeInStagger, FadeInStaggerItem } from "@/components/animations/FadeInStagger";

// Slim trust strip shown directly beneath the homepage hero. Numbers are
// placeholder copy — swap in real figures once we have them to report.
const STATS = [
  { icon: Users, value: "500+", label: "Sessions Guided" },
  { icon: Star, value: "4.9/5", label: "Average Rating" },
  { icon: Clock3, value: "15+", label: "Years Combined Experience" },
  { icon: Globe2, value: "20+", label: "Countries Reached" },
];

// Brought up to the same elevation/hover language as the Services cards
// (bordered white circle, soft brand-tinted wash, gold glow on hover)
// while staying firmly in the light token set — no dark colors borrowed.
export function TrustBand() {
  return (
    <section className="noise-overlay relative overflow-hidden border-y border-border bg-background-alt py-12 sm:py-14">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_140%_at_50%_50%,rgba(37,171,142,0.05),transparent_70%)]"
      />
      <Container className="relative">
        <FadeInStagger className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 sm:gap-x-2 sm:divide-x sm:divide-border">
          {STATS.map(({ icon: Icon, value, label }) => (
            <FadeInStaggerItem
              key={label}
              className="group ease-premium flex flex-col items-center gap-3 text-center transition-transform duration-500 sm:px-5"
            >
              <span className="ease-premium relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-border bg-white shadow-[var(--shadow-elevated)] transition-all duration-500 group-hover:-translate-y-1 group-hover:border-accent/40 group-hover:shadow-[var(--shadow-glow-gold)]">
                <span
                  aria-hidden
                  className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(37,171,142,0.14),transparent_65%)]"
                />
                <Icon className="relative h-5 w-5 text-primary-light" aria-hidden />
              </span>
              <span className="flex flex-col items-center gap-0.5">
                <span className="font-heading text-[26px] leading-none text-foreground">{value}</span>
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                  {label}
                </span>
              </span>
            </FadeInStaggerItem>
          ))}
        </FadeInStagger>
      </Container>
    </section>
  );
}
