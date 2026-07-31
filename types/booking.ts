export type BookingStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled";

export interface Booking {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string | null;
  service: string;
  status: BookingStatus;
  scheduledAt: string;
  notes: string | null;
  createdAt: string;
}

export interface BookingFilterValues {
  status: BookingStatus | "all";
  service: string | "all";
  dateFrom: string | null;
  dateTo: string | null;
  query: string;
}
