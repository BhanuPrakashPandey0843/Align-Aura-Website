import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { PlaceholderSection } from "@/components/sections/PlaceholderSection";

export const metadata: Metadata = {
  title: "Vedic Wisdom",
  description: "Explore the Vedic teachings and traditions that shape Align Aura's work.",
};

export default function VedicWisdomPage() {
  return (
    <>
      <Hero
        eyebrow="Vedic Wisdom"
        title="Timeless teachings for modern life"
        description="An introduction to the Vedic traditions and principles Align Aura draws from."
      />

      {/* Future implementation: core concepts explainer */}
      <PlaceholderSection
        title="Core concepts"
        description="Explain foundational Vedic concepts in accessible terms."
      />

      {/* Future implementation: teachings organized by topic */}
      <PlaceholderSection
        title="Explore by topic"
        description="Group teachings, practices, or articles by theme."
        tint
      />

      {/* Future implementation: recommended reading / resources */}
      <PlaceholderSection
        title="Recommended resources"
        description="Curated texts, articles, or practices for deeper study."
      />
    </>
  );
}
