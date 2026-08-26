import type { Metadata } from "next";
import { BookingConfirmed } from "@/components/sections/BookingConfirmed";

export const metadata: Metadata = {
  title: "Booking Confirmed",
  description: "Your payment was successful — schedule your session.",
};

export default function BookingConfirmedPage() {
  return <BookingConfirmed />;
}
