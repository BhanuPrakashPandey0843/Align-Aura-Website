import type { Metadata } from "next";
import { ServiceBookingHero } from "@/components/sections/ServiceBookingHero";
import { getServiceBySlug } from "@/data/services";
import { notFound } from "next/navigation";

const service = getServiceBySlug("vastu-consultation");

export const metadata: Metadata = {
  title: "Vastu Consultation",
  description: "Empower your spaces for better energy alignment — book your Vastu Consultation.",
};

export default function VastuConsultationPage() {
  if (!service) notFound();
  return <ServiceBookingHero service={service} />;
}
