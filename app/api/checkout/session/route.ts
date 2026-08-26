import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { getServiceBySlug } from "@/data/services";

// Verifies a completed Checkout Session server-side (using the secret
// key) before the confirmation page is allowed to show the Calendly
// scheduler. The client only ever sees the session_id from the success_url
// query string — never the full session payload beyond what we choose to
// return here.

export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get("session_id");

  if (!sessionId) {
    return NextResponse.json({ error: "Missing session_id." }, { status: 400 });
  }

  let stripe;
  try {
    stripe = getStripe();
  } catch {
    return NextResponse.json({ error: "Payments are not configured." }, { status: 503 });
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    const paid = session.payment_status === "paid";
    const serviceSlug = session.metadata?.serviceSlug;
    const service = serviceSlug ? getServiceBySlug(serviceSlug) : undefined;

    if (!paid) {
      return NextResponse.json({ paid: false, status: session.payment_status });
    }

    return NextResponse.json({
      paid: true,
      customerName: session.metadata?.customerName ?? "",
      customerEmail: session.customer_details?.email ?? session.customer_email ?? "",
      serviceTitle: service?.title ?? session.metadata?.serviceTitle ?? "your session",
    });
  } catch (error) {
    console.error("Stripe session retrieval failed:", error);
    return NextResponse.json({ error: "Could not verify this payment session." }, { status: 502 });
  }
}
