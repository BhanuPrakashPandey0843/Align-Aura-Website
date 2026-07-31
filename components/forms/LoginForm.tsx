"use client";

import * as React from "react";
import Link from "next/link";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { AUTH_ROUTES } from "@/constants/routes";
import { login } from "@/services/authService";

// Validation-ready: fields are already wired to state and a submit
// handler. Swap the try/catch body for real Firebase Auth once it's
// integrated — the form UI itself won't need to change.
export function LoginForm() {
  const [values, setValues] = React.useState({ email: "", password: "" });
  const [error, setError] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await login(values);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <Input
        label="Email"
        type="email"
        name="email"
        autoComplete="email"
        required
        value={values.email}
        onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
      />
      <Input
        label="Password"
        type="password"
        name="password"
        autoComplete="current-password"
        required
        value={values.password}
        onChange={(e) => setValues((prev) => ({ ...prev, password: e.target.value }))}
      />
      <div className="flex justify-end">
        <Link
          href={AUTH_ROUTES.forgotPassword}
          className="text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          Forgot password?
        </Link>
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button type="submit" isLoading={isSubmitting} className="w-full">
        Log In
      </Button>
    </form>
  );
}
