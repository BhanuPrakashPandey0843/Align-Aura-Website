"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { StardustSubmitButton } from "@/components/ui/StardustButton";
import { SUPPORT_EMAIL } from "@/constants/booking";
import type { PremiumService } from "@/data/services";

// Shared dark-surface field styling — merged over Input/Textarea's default
// light-theme classes via tailwind-merge (see components/ui/Input.tsx),
// so the primitives stay reusable instead of forking dark variants.
const darkField =
  "border-white/15 bg-white/[0.04] text-[#f6f0e4] placeholder:text-[#f6f0e4]/35 " +
  "focus-visible:border-[#dba956] focus-visible:bg-white/[0.07] focus-visible:shadow-[0_0_0_3px_rgba(219,169,86,0.16)]";
const darkLabel = "text-[#f6f0e4]/85";

interface BookingFormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const INITIAL_VALUES: BookingFormValues = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

// Real flow: submitting this form creates a Stripe Checkout Session
// (via /api/checkout) for the selected service and redirects the browser
// to Stripe's hosted payment page. On success, Stripe redirects back to
// /booking/success, which verifies the payment server-side and shows
// the Calendly scheduler. Date/time are picked there, in Calendly — not
// in this form — so there's exactly one scheduling step, after payment.
export function BookingForm({ service }: { service: PremiumService }) {
  const searchParams = useSearchParams();
  const [values, setValues] = React.useState<BookingFormValues>(INITIAL_VALUES);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (searchParams.get("checkout") === "cancelled") {
      toast.info("Payment cancelled", {
        description: "Your card was not charged. Feel free to try again whenever you're ready.",
      });
    }
  }, [searchParams]);

  const update =
    (field: keyof BookingFormValues) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValues((prev) => ({ ...prev, [field]: event.target.value }));

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceSlug: service.slug,
          name: values.name,
          email: values.email,
          phone: values.phone,
          message: values.message,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.url) {
        setErrorMessage(data?.error ?? "We couldn't start the payment process. Please try again.");
        setIsSubmitting(false);
        return;
      }

      // Full navigation to Stripe's hosted Checkout page. isSubmitting
      // stays true through this redirect so the button shows a loading
      // state until the browser actually leaves the page.
      window.location.href = data.url;
    } catch {
      setErrorMessage("A network error occurred. Please check your connection and try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <Input
        label="Name"
        name="name"
        placeholder="Your full name"
        required
        value={values.name}
        onChange={update("name")}
        className={darkField}
        labelClassName={darkLabel}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Email"
          type="email"
          name="email"
          placeholder="you@example.com"
          required
          value={values.email}
          onChange={update("email")}
          className={darkField}
          labelClassName={darkLabel}
        />
        <Input
          label="Phone"
          type="tel"
          name="phone"
          placeholder="Your phone number"
          value={values.phone}
          onChange={update("phone")}
          className={darkField}
          labelClassName={darkLabel}
        />
      </div>
      <Textarea
        label="Message / Requirements"
        name="message"
        placeholder="Anything you'd like your practitioner to know ahead of the session..."
        value={values.message}
        onChange={update("message")}
        className={darkField}
        labelClassName={darkLabel}
      />

      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[12px] border border-[rgba(193,79,63,0.35)] bg-[rgba(193,79,63,0.08)] px-4 py-3"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#e0776a]" aria-hidden />
          <p className="font-sans text-sm text-[#f6f0e4]/85">
            {errorMessage} If this keeps happening, email us at{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="underline underline-offset-2">
              {SUPPORT_EMAIL}
            </a>
            .
          </p>
        </div>
      )}

      <p className="font-sans text-xs leading-relaxed text-[#f6f0e4]/45">
        You&apos;ll be taken to Stripe to securely complete payment ({service.price} {service.currency}), then
        choose your date and time.
      </p>

      <StardustSubmitButton isLoading={isSubmitting} className="mt-2 w-full sm:w-fit">
        {isSubmitting ? "Redirecting to payment..." : `Continue to Payment · ${service.price}`}
      </StardustSubmitButton>
    </form>
  );
}
