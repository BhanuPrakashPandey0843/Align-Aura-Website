import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceBookingHero } from "@/components/sections/ServiceBookingHero";
import { getServiceBySlug } from "@/data/services";

const service = getServiceBySlug("numero-vastu-reading");

export const metadata: Metadata = {
  title: "Numero-Vastu Reading",
  description: "Decode your numbers. Align your space. Elevate your life. Book your Numero-Vastu Reading.",
};

export default function NumeroVastuReadingPage() {
  if (!service) notFound();
  return <ServiceBookingHero service={service} />;
}
