"use client";

import * as React from "react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";

// Placeholder submit handler — wire this up to a route handler / email
// service / Firestore collection once the backend is ready.
export function ContactForm() {
  const [values, setValues] = React.useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    // TODO: send `values` to a route handler once the backend is ready.
    await new Promise((resolve) => setTimeout(resolve, 400));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="flex flex-col items-start gap-3 py-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <svg
            className="h-5 w-5 text-primary"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
            aria-hidden
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </span>
        <h3 className="font-heading text-xl text-foreground">Message sent</h3>
        <p className="font-sans text-[15px] leading-relaxed text-muted-foreground">
          Thank you for reaching out — we&apos;ll be in touch soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <Input
        label="Name"
        name="name"
        placeholder="Your full name"
        required
        value={values.name}
        onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
      />
      <Input
        label="Email"
        type="email"
        name="email"
        placeholder="you@example.com"
        required
        value={values.email}
        onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
      />
      <Textarea
        label="Message"
        name="message"
        placeholder="Tell us what you'd like help with..."
        required
        value={values.message}
        onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
      />
      <Button type="submit" isLoading={isSubmitting} size="lg" className="w-full sm:w-fit">
        Send Message
      </Button>
    </form>
  );
}
