"use client";

import * as React from "react";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { cn } from "@/lib/utils";

// Presentational newsletter signup — not wired to a backend yet. Confirms
// locally via toast so the footer feels complete without inventing a real
// subscription endpoint. Wire this up to an actual list/service when ready.
export function NewsletterForm({ className }: { className?: string }) {
  const [email, setEmail] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setIsSubmitting(false);
    setEmail("");
    toast.success("You're on the list", {
      description: "Thank you for subscribing to Align Aura.",
    });
  };

  return (
    <form onSubmit={handleSubmit} className={cn("flex w-full max-w-sm items-center gap-2", className)}>
      <div className="relative flex-1">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          aria-label="Email address"
          className={cn(
            "h-12 w-full rounded-full border border-border bg-background-deep/40 px-5 font-sans text-[14px] text-foreground",
            "placeholder:text-muted-foreground/60",
            "transition-all duration-200",
            "focus-visible:outline-none focus-visible:border-primary-light focus-visible:shadow-[0_0_0_3px_rgba(37,171,142,0.22)]"
          )}
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        aria-label="Subscribe"
        className={cn(
          "flex h-12 w-12 shrink-0 items-center justify-center rounded-full",
          "bg-[linear-gradient(135deg,var(--primary)_0%,var(--primary-light)_60%,var(--mint)_100%)] text-primary-foreground",
          "shadow-[var(--shadow-glow-aqua)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110",
          "disabled:cursor-not-allowed disabled:opacity-60"
        )}
      >
        {isSubmitting ? (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : (
          <Send className="h-4 w-4" aria-hidden />
        )}
      </button>
    </form>
  );
}
