import Link from "next/link";
import { Card, CardContent } from "@/components/ui/Card";
import { BookingStatusBadge } from "@/components/booking/BookingStatus";
import { formatDateTime } from "@/utils/date";
import { ADMIN_ROUTES } from "@/constants/routes";
import type { Booking } from "@/types/booking";

export function BookingCard({ booking }: { booking: Booking }) {
  return (
    <Link href={ADMIN_ROUTES.bookingDetails(booking.id)}>
      <Card className="transition-shadow hover:shadow-md">
        <CardContent className="flex flex-col gap-3 p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-medium">{booking.clientName}</p>
              <p className="text-sm text-muted-foreground">{booking.service}</p>
            </div>
            <BookingStatusBadge status={booking.status} />
          </div>
          <p className="text-sm text-muted-foreground">
            {formatDateTime(booking.scheduledAt)}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
