import type { Booking, BookingFilterValues } from "@/types/booking";

// Service-layer placeholders for the Booking module. See blogService.ts
// for the pattern this follows.

export async function getBookings(
  _filters?: Partial<BookingFilterValues>
): Promise<Booking[]> {
  // TODO: replace with real data fetching (e.g. Firestore query).
  return [];
}

export async function getBookingById(_id: string): Promise<Booking | null> {
  // TODO: replace with real data fetching.
  return null;
}

export async function updateBookingStatus(
  _id: string,
  _status: Booking["status"]
): Promise<void> {
  throw new Error("updateBookingStatus is not implemented yet.");
}
