import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceBookingHero } from "@/components/sections/ServiceBookingHero";
import { getServiceBySlug } from "@/data/services";

const service = getServiceBySlug("numerology-readings");

export const metadata: Metadata = {
  title: "Numerology Readings",
  description: "Your birth numbers aren't random. They're a map. Book your Numerology Reading.",
};

export default function NumerologyReadingsPage() {
  if (!service) notFound();
  return <ServiceBookingHero service={service} />;
}
