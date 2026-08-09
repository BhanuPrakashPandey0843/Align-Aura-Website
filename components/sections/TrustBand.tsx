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

export function TrustBand() {
  return (
    <section className="relative border-y border-border bg-background-deep/30 py-10">
      <Container>
        <FadeInStagger className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {STATS.map(({ icon: Icon, value, label }) => (
            <FadeInStaggerItem
              key={label}
              className="flex flex-col items-center gap-2 text-center sm:flex-row sm:justify-center sm:gap-3 sm:text-left"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Icon className="h-5 w-5 text-primary" aria-hidden />
              </span>
              <span className="flex flex-col">
                <span className="font-heading text-[22px] leading-none text-foreground">{value}</span>
                <span className="font-sans text-xs uppercase tracking-[0.1em] text-muted-foreground">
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
