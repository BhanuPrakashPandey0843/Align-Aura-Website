import Stripe from "stripe";

// Server-only Stripe client. Import this ONLY from Route Handlers
// (app/api/**/route.ts) or other server-side code — never from a
// Client Component ("use client"). There is no bundler enforcement of
// that boundary here (the `server-only` package isn't a project
// dependency), so this file must not be imported from client code —
// doing so would bundle STRIPE_SECRET_KEY into the browser.
//
// The client is created lazily inside getStripe() rather than at
// module-load time, so the rest of the app can still build/run without
// Stripe configured — the checkout route can catch the error and
// surface a clear "not configured" message instead of crashing.
let stripeClient: Stripe | null = null;

export function getStripe(): Stripe {
  if (stripeClient) return stripeClient;

  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error("Missing STRIPE_SECRET_KEY environment variable.");
  }

  stripeClient = new Stripe(secretKey, {
    typescript: true,
  });
  return stripeClient;
}

// Resolves the absolute site origin used to build Stripe's success_url /
// cancel_url. Prefers an explicit env var (needed in production, where
// there's no reliable request-derived origin behind some proxies);
// falls back to the request's own origin in development. Trailing
// slashes are stripped so callers can safely do `${origin}/path` without
// risking a double slash (e.g. NEXT_PUBLIC_SITE_URL="https://x.com/"
// would otherwise produce "https://x.com//path", which can break
// routing on some hosts).
export function getSiteUrl(requestOrigin?: string): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || requestOrigin || "http://localhost:3000";
  return raw.replace(/\/+$/, "");
}
