import type { Metadata } from "next";
import Link from "next/link";
import { ForgotPasswordForm } from "@/components/forms/ForgotPasswordForm";
import { AUTH_ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: "Forgot Password",
  description: "Reset your Align Aura account password.",
};

export default function ForgotPasswordPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5 text-center">
        <h1 className="font-heading text-[26px] text-foreground">Reset your password</h1>
        <p className="font-sans text-sm text-muted-foreground">
          Enter your email and we&apos;ll send you a reset link.
        </p>
      </div>
      <ForgotPasswordForm />
      <p className="text-center font-sans text-sm text-muted-foreground">
        Remembered your password?{" "}
        <Link href={AUTH_ROUTES.login} className="font-medium text-foreground hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
