import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { Container } from "@/components/common/Container";
import { Card, CardContent } from "@/components/ui/Card";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Align Aura for bookings, questions, or collaborations.",
};

const CONTACT_DETAILS = [
  { icon: Mail, label: "hello@alignaura.com" },
  { icon: Phone, label: "+1 (000) 000-0000" },
  { icon: MapPin, label: "Location details coming soon" },
];

export default function ContactPage() {
  return (
    <>
      <Hero
        eyebrow="Contact Us"
        title="We'd love to hear from you"
        description="Reach out with questions about offerings, bookings, or collaborations."
      />

      <Container className="grid gap-10 py-20 sm:py-24 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col gap-4">
          {CONTACT_DETAILS.map(({ icon: Icon, label }) => (
            <Card key={label}>
              <CardContent className="flex items-center gap-4 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" aria-hidden />
                </span>
                <span className="font-sans text-[15px] text-foreground">{label}</span>
              </CardContent>
            </Card>
          ))}
          {/* Future implementation: embedded map / office hours */}
        </div>

        <Card>
          <CardContent className="p-6 sm:p-8">
            <ContactForm />
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
