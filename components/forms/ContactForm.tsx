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
      <p className="text-sm text-muted-foreground">
        Thank you for reaching out — we&apos;ll be in touch soon.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <Input
        label="Name"
        name="name"
        required
        value={values.name}
        onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
      />
      <Input
        label="Email"
        type="email"
        name="email"
        required
        value={values.email}
        onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
      />
      <Textarea
        label="Message"
        name="message"
        required
        value={values.message}
        onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
      />
      <Button type="submit" isLoading={isSubmitting} className="w-full sm:w-fit">
        Send Message
      </Button>
    </form>
  );
}
