import type { Metadata } from "next";
import Link from "next/link";
import { SignupForm } from "@/components/forms/SignupForm";
import { AUTH_ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create your Align Aura account.",
};

export default function SignupPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1 text-center">
        <h1 className="text-xl font-semibold">Create your account</h1>
        <p className="text-sm text-muted-foreground">
          Join Align Aura to book sessions and save your progress.
        </p>
      </div>
      <SignupForm />
      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href={AUTH_ROUTES.login} className="font-medium text-foreground hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
