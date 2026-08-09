import { Star } from "lucide-react";
import { PlaceholderSection } from "@/components/sections/PlaceholderSection";
import { Card, CardContent } from "@/components/ui/Card";
import { FadeInStagger, FadeInStaggerItem } from "@/components/animations/FadeInStagger";

// Sample voices to preview the section filled in — replace with real
// client testimonials once collected.
const TESTIMONIALS = [
  {
    name: "Meera S.",
    role: "Astrology Reading",
    quote:
      "My reading with Align Aura was the first time astrology felt grounded instead of vague. Ananya explained everything with so much clarity.",
  },
  {
    name: "James T.",
    role: "Ayurvedic Consultation",
    quote:
      "Small, sustainable changes to my routine made a bigger difference than any diet I've tried. I finally feel like I understand my own body.",
  },
  {
    name: "Divya K.",
    role: "Meditation Coaching",
    quote:
      "Patient, warm, and genuinely invested in helping me build a practice that actually sticks. I look forward to every session.",
  },
];

export function Testimonials() {
  return (
    <PlaceholderSection
      eyebrow="Testimonials"
      title="Stories from those we've guided"
      description="Real words from clients who found a little more clarity through Align Aura."
      align="center"
    >
      <FadeInStagger className="grid gap-6 sm:grid-cols-3">
        {TESTIMONIALS.map(({ name, role, quote }) => (
          <FadeInStaggerItem key={name}>
            <Card className="h-full">
              <CardContent className="flex h-full flex-col gap-5 p-7">
                <div className="flex gap-1" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="font-sans text-[15px] leading-relaxed text-muted-foreground">
                  &ldquo;{quote}&rdquo;
                </p>
                <div className="mt-auto flex items-center gap-3 pt-2">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/20 font-heading text-sm text-foreground">
                    {name.charAt(0)}
                  </span>
                  <div className="flex flex-col">
                    <span className="font-sans text-sm font-semibold text-foreground">{name}</span>
                    <span className="font-sans text-xs text-muted-foreground">{role}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </FadeInStaggerItem>
        ))}
      </FadeInStagger>
    </PlaceholderSection>
  );
}
