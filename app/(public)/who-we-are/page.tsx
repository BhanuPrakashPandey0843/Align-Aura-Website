import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { PlaceholderSection } from "@/components/sections/PlaceholderSection";

export const metadata: Metadata = {
  title: "Who We Are",
  description: "Learn about the people and philosophy behind Align Aura.",
};

export default function WhoWeArePage() {
  return (
    <>
      <Hero
        eyebrow="Who We Are"
        title="The story and people behind Align Aura"
        description="An introduction to our founders, philosophy, and the tradition we draw from."
      />

      {/* Future implementation: founder/team story */}
      <PlaceholderSection
        title="Our story"
        description="Share how Align Aura began and the values that guide the work."
      />

      {/* Future implementation: team member profiles */}
      <PlaceholderSection
        title="Meet the team"
        description="Profile cards for founders, practitioners, or contributors."
        tint
      />

      {/* Future implementation: mission / values grid */}
      <PlaceholderSection
        title="What we stand for"
        description="Core values or guiding principles, presented as a grid or list."
      />
    </>
  );
}
