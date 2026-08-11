import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/forms/LoginForm";
import { AUTH_ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: "Log In",
  description: "Log in to your Align Aura account.",
};

export default function LoginPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5 text-center">
        <h1 className="font-heading text-[26px] text-foreground">Welcome back</h1>
        <p className="font-sans text-sm text-muted-foreground">Log in to continue.</p>
      </div>
      <LoginForm />
      <p className="text-center font-sans text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link href={AUTH_ROUTES.signup} className="font-medium text-foreground hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}
