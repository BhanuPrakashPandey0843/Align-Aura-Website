import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { PlaceholderSection } from "@/components/sections/PlaceholderSection";

export const metadata: Metadata = {
  title: "What We Offer",
  description: "Explore Align Aura's services, consultations, and offerings.",
};

export default function WhatWeOfferPage() {
  return (
    <>
      <Hero
        eyebrow="What We Offer"
        title="Services and offerings for every step of the journey"
        description="A clear overview of consultations, courses, and offerings available."
      />

      {/* Future implementation: services grid/list with pricing */}
      <PlaceholderSection
        title="Our services"
        description="List each offering with a short description, and link to booking."
      />

      {/* Future implementation: process / how it works */}
      <PlaceholderSection
        title="How it works"
        description="Walk visitors through the steps from booking to session."
        tint
      />

      {/* Future implementation: FAQ */}
      <PlaceholderSection
        title="Frequently asked questions"
        description="Answer common questions about offerings, pricing, and scheduling."
      />
    </>
  );
}
