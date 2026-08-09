import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock3, CheckCircle2 } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { Container } from "@/components/common/Container";
import { Card, CardContent } from "@/components/ui/Card";
import { ContactForm } from "@/components/forms/ContactForm";
import { FadeIn } from "@/components/animations/FadeIn";
import { FadeInStagger, FadeInStaggerItem } from "@/components/animations/FadeInStagger";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Align Aura for bookings, questions, or collaborations.",
};

const CONTACT_DETAILS = [
  { icon: Mail, label: "Email", value: "hello@alignaura.com", href: "mailto:hello@alignaura.com" },
  { icon: Phone, label: "Phone", value: "+1 (000) 000-0000", href: "tel:+10000000000" },
  { icon: MapPin, label: "Location", value: "Location details coming soon" },
];

const OFFICE_HOURS = [
  { day: "Monday – Friday", hours: "9:00 AM – 6:00 PM" },
  { day: "Saturday", hours: "10:00 AM – 3:00 PM" },
  { day: "Sunday", hours: "Closed" },
];

export default function ContactPage() {
  return (
    <>
      <Hero
        eyebrow="Contact Us"
        title="We'd love to hear from you"
        description="Reach out with questions about offerings, bookings, or collaborations."
      />

      <Container className="flex flex-col gap-16 py-20 sm:py-24">
        {/* trust strip — sets expectations before the form asks for anything */}
        <FadeIn>
          <div className="flex flex-col items-start gap-4 rounded-[var(--radius-card)] border border-border bg-card/40 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden />
              </span>
              <p className="font-sans text-sm font-medium text-foreground">
                Currently accepting new clients — we typically respond within 24 hours.
              </p>
            </div>
          </div>
        </FadeIn>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-8">
            <FadeInStagger className="flex flex-col gap-4">
              {CONTACT_DETAILS.map(({ icon: Icon, label, value, href }) => {
                const content = (
                  <CardContent className="flex items-center gap-4 p-6">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" aria-hidden />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                        {label}
                      </span>
                      <span className="font-sans text-[15px] text-foreground">{value}</span>
                    </div>
                  </CardContent>
                );
                return (
                  <FadeInStaggerItem key={label}>
                    {href ? (
                      <Card className="block">
                        <a href={href} className="block">
                          {content}
                        </a>
                      </Card>
                    ) : (
                      <Card>{content}</Card>
                    )}
                  </FadeInStaggerItem>
                );
              })}
            </FadeInStagger>

            <FadeIn>
              <Card className="hover:translate-y-0 hover:shadow-[var(--shadow-elevated)]">
                <CardContent className="flex flex-col gap-4 p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/10">
                      <Clock3 className="h-4 w-4 text-accent" aria-hidden />
                    </span>
                    <span className="font-heading text-[17px] text-foreground">Office Hours</span>
                  </div>
                  <ul className="flex flex-col gap-2.5">
                    {OFFICE_HOURS.map(({ day, hours }) => (
                      <li
                        key={day}
                        className="flex items-center justify-between font-sans text-sm text-muted-foreground"
                      >
                        <span>{day}</span>
                        <span className="font-medium text-foreground">{hours}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </FadeIn>
          </div>

          <FadeIn>
            <Card className="hover:translate-y-0 hover:shadow-[var(--shadow-elevated)]">
              <CardContent className="p-6 sm:p-8">
                <h2 className="mb-6 font-heading text-[24px] text-foreground">Send a message</h2>
                <ContactForm />
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </Container>
    </>
  );
}
