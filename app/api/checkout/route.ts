import { NextRequest, NextResponse } from "next/server";
import { getStripe, getSiteUrl } from "@/lib/stripe";
import { getServiceBySlug } from "@/data/services";

// Creates a Stripe Checkout Session for one of the three premium
// services and returns its hosted-payment-page URL. The client redirects
// the browser to that URL directly (window.location.href = url) — no
// Stripe publishable key or @stripe/stripe-js call needed for this flow,
// which keeps the secret key fully server-side and the client integration
// minimal.
//
// Required env: STRIPE_SECRET_KEY (server-only secret key).
// Optional env: NEXT_PUBLIC_SITE_URL (absolute origin for success/cancel
// redirect URLs in production; falls back to the request's own origin).

interface CheckoutRequestBody {
  serviceSlug?: string;
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export async function POST(request: NextRequest) {
  let body: CheckoutRequestBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { serviceSlug, name, email, phone, message } = body;

  if (!serviceSlug || !name || !email) {
    return NextResponse.json(
      { error: "Missing required fields: serviceSlug, name, and email are required." },
      { status: 400 }
    );
  }

  const service = getServiceBySlug(serviceSlug);
  if (!service) {
    return NextResponse.json({ error: "Unknown service." }, { status: 404 });
  }

  let stripe;
  try {
    stripe = getStripe();
  } catch {
    return NextResponse.json(
      { error: "Payments are not configured yet. Please contact us directly to book." },
      { status: 503 }
    );
  }

  const origin = getSiteUrl(request.nextUrl.origin);

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      customer_email: email,
      line_items: [
        {
          price_data: {
            currency: service.currency.toLowerCase(),
            unit_amount: Math.round(service.priceValue * 100),
            product_data: {
              name: service.title,
              description: service.description,
            },
          },
          quantity: 1,
        },
      ],
      metadata: {
        serviceSlug: service.slug,
        serviceTitle: service.title,
        customerName: name,
        customerPhone: phone ?? "",
        customerMessage: message ?? "",
      },
      success_url: `${origin}/booking/confirmed?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}${service.href}?checkout=cancelled`,
    });

    if (!session.url) {
      return NextResponse.json({ error: "Stripe did not return a checkout URL." }, { status: 502 });
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout session creation failed:", error);
    return NextResponse.json(
      { error: "We couldn't start the payment process. Please try again in a moment." },
      { status: 502 }
    );
  }
}
