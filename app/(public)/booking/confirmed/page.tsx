import { redirect } from "next/navigation";

// Legacy path. The live route is now /booking/success — this only exists
// so any stale/cached links to /booking/confirmed don't dead-end in a 404.
// Preserves the session_id query param so verification still works.
export default async function LegacyBookingConfirmedPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const sessionId = params.session_id;
  const query = sessionId ? `?session_id=${encodeURIComponent(String(sessionId))}` : "";
  redirect(`/booking/success${query}`);
}
