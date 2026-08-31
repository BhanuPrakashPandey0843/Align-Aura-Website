// Calendly scheduling link shown after a successful Stripe payment. Set
// NEXT_PUBLIC_CALENDLY_URL in the environment to the practitioner's real
// Calendly event page (e.g. https://calendly.com/alignaura/consultation).
// Falls back to a placeholder so the confirmation page can still render a
// clear "not configured" state instead of crashing when it's unset.
export const CALENDLY_URL = process.env.NEXT_PUBLIC_CALENDLY_URL || "";

// Where customers should reach out if Stripe checkout fails, a payment
// can't be verified, or anything else goes wrong in the booking flow.
// Same address used on the Contact page — shared here so every
// payment-failure surface (checkout errors, unverifiable sessions,
// missing sessions) points to one consistent place.
export const SUPPORT_EMAIL = "alignaurareadings@gmail.com";
