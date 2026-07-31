import { StatusBadge } from "@/components/common/StatusBadge";
import type { BookingStatus } from "@/types/booking";

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  return <StatusBadge status={status} />;
}
