"use client";

import * as React from "react";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { StardustSubmitButton } from "@/components/ui/StardustButton";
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
  preferredDate: string;
  preferredTime: string;
  message: string;
}

const INITIAL_VALUES: BookingFormValues = {
  name: "",
  email: "",
  phone: "",
  preferredDate: "",
  preferredTime: "",
  message: "",
};

export function BookingForm({ service }: { service: PremiumService }) {
  const [values, setValues] = React.useState<BookingFormValues>(INITIAL_VALUES);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  const update =
    (field: keyof BookingFormValues) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValues((prev) => ({ ...prev, [field]: event.target.value }));

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    // Placeholder submit — wire this up to a route handler / Firestore
    // booking write once the backend is ready (see
    // services/bookingService.ts for the pattern this should follow).
    await new Promise((resolve) => setTimeout(resolve, 500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="flex flex-col items-start gap-3 py-2">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(219,169,86,0.4)] bg-white/5">
          <CheckCircle2 className="h-5 w-5 text-[#dba956]" aria-hidden />
        </span>
        <h3 className="font-heading text-xl text-[#f6f0e4]">Request received</h3>
        <p className="font-sans text-[15px] leading-relaxed text-[#f6f0e4]/70">
          Thank you for booking your {service.title.toLowerCase()}. We&apos;ll confirm your session by email
          within 24 hours.
        </p>
      </div>
    );
  }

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
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Preferred Date"
          type="date"
          name="preferredDate"
          required
          value={values.preferredDate}
          onChange={update("preferredDate")}
          className={cn(darkField, "[color-scheme:dark]")}
          labelClassName={darkLabel}
        />
        <Input
          label="Preferred Time"
          type="time"
          name="preferredTime"
          required
          value={values.preferredTime}
          onChange={update("preferredTime")}
          className={cn(darkField, "[color-scheme:dark]")}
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
      <StardustSubmitButton isLoading={isSubmitting} className="mt-2 w-full sm:w-fit">
        {isSubmitting ? "Sending..." : "Continue"}
      </StardustSubmitButton>
    </form>
  );
}
