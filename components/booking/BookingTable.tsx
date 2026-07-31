import Link from "next/link";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/Table";
import { EmptyState } from "@/components/ui/EmptyState";
import { BookingStatusBadge } from "@/components/booking/BookingStatus";
import { formatDateTime } from "@/utils/date";
import { ADMIN_ROUTES } from "@/constants/routes";
import type { Booking } from "@/types/booking";

export function BookingTable({ bookings }: { bookings: Booking[] }) {
  if (bookings.length === 0) {
    return (
      <EmptyState
        title="No bookings found"
        description="Bookings matching your filters will appear here."
      />
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Client</TableHead>
          <TableHead>Service</TableHead>
          <TableHead>Scheduled</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {bookings.map((booking) => (
          <TableRow key={booking.id}>
            <TableCell className="font-medium">
              <Link href={ADMIN_ROUTES.bookingDetails(booking.id)} className="hover:underline">
                {booking.clientName}
              </Link>
            </TableCell>
            <TableCell className="text-muted-foreground">{booking.service}</TableCell>
            <TableCell className="text-muted-foreground">
              {formatDateTime(booking.scheduledAt)}
            </TableCell>
            <TableCell>
              <BookingStatusBadge status={booking.status} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
