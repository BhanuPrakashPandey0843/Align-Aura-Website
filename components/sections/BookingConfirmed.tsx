"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { InlineWidget } from "react-calendly";
import { CheckCircle2, AlertTriangle, ArrowLeft } from "lucide-react";
import { Container } from "@/components/common/Container";
import { StarField } from "@/components/common/StarField";
import { FadeIn } from "@/components/animations/FadeIn";
import { CALENDLY_URL, SUPPORT_EMAIL } from "@/constants/booking";
import { PUBLIC_ROUTES } from "@/constants/routes";

type VerifyState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "unpaid" }
  | { status: "paid"; customerName: string; customerEmail: string; serviceTitle: string };

async function verifySession(sessionId: string): Promise<VerifyState> {
  try {
    const res = await fetch(`/api/checkout/session?session_id=${encodeURIComponent(sessionId)}`);
    const data = await res.json();

    if (!res.ok) {
      return { status: "error", message: data?.error ?? "Could not verify this payment session." };
    }
    if (!data.paid) {
      return { status: "unpaid" };
    }
    return {
      status: "paid",
      customerName: data.customerName ?? "",
      customerEmail: data.customerEmail ?? "",
      serviceTitle: data.serviceTitle ?? "your session",
    };
  } catch {
    return { status: "error", message: "A network error occurred while confirming your payment." };
  }
}

// Shared "celestial dark" surface + copy shell, so loading/error/success
// states all sit inside the same premium frame instead of flashing
// between different layouts.
function ConfirmedShell({ children }: { children: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#0a1d19_0%,#0d2822_45%,#091815_100%)] py-20 sm:py-28 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(63,210,176,0.16),transparent_60%)]"
      />
      <StarField count={70} seed={11} className="opacity-70" />
      <Container className="relative flex flex-col items-center gap-8 text-center">{children}</Container>
    </section>
  );
}

function LoadingState() {
  return (
    <ConfirmedShell>
      <span
        aria-hidden
        className="h-10 w-10 animate-spin rounded-full border-2 border-[rgba(219,169,86,0.35)] border-t-[#dba956]"
      />
      <p className="font-sans text-[15px] text-[#f6f0e4]/70">Confirming your payment&hellip;</p>
    </ConfirmedShell>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <ConfirmedShell>
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[rgba(193,79,63,0.4)] bg-white/5">
        <AlertTriangle className="h-6 w-6 text-[#e0776a]" aria-hidden />
      </span>
      <h1 className="font-heading text-[28px] text-[#f6f0e4] sm:text-[34px]">We couldn&apos;t confirm that</h1>
      <p className="max-w-md font-sans text-[15px] leading-relaxed text-[#f6f0e4]/70">{message}</p>
      <p className="font-sans text-[14px] text-[#f6f0e4]/55">
        If you were charged, please email us at{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`} className="text-[#dba956] underline underline-offset-2">
          {SUPPORT_EMAIL}
        </a>{" "}
        and we&apos;ll sort it out right away.
      </p>
      <Link
        href={PUBLIC_ROUTES.home}
        className="mt-2 inline-flex items-center gap-2 font-sans text-sm font-medium text-[#f6f0e4]/70 transition-colors hover:text-[#dba956]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to home
      </Link>
    </ConfirmedShell>
  );
}

function MissingSessionState() {
  return (
    <ConfirmedShell>
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[rgba(219,169,86,0.4)] bg-white/5">
        <AlertTriangle className="h-6 w-6 text-[#dba956]" aria-hidden />
      </span>
      <h1 className="font-heading text-[28px] text-[#f6f0e4] sm:text-[34px]">No payment found</h1>
      <p className="max-w-md font-sans text-[15px] leading-relaxed text-[#f6f0e4]/70">
        This page confirms a booking after checkout. If you were sent here directly, please book a session
        first.
      </p>
      <p className="font-sans text-[14px] text-[#f6f0e4]/55">
        If you believe this is a mistake or a payment didn&apos;t go through as expected, email us at{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`} className="text-[#dba956] underline underline-offset-2">
          {SUPPORT_EMAIL}
        </a>
        .
      </p>
      <Link
        href={PUBLIC_ROUTES.home}
        className="mt-2 inline-flex items-center gap-2 font-sans text-sm font-medium text-[#f6f0e4]/70 transition-colors hover:text-[#dba956]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to home
      </Link>
    </ConfirmedShell>
  );
}

function CalendlyMissingState({ serviceTitle }: { serviceTitle: string }) {
  return (
    <ConfirmedShell>
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[rgba(219,169,86,0.4)] bg-white/5">
        <CheckCircle2 className="h-6 w-6 text-[#dba956]" aria-hidden />
      </span>
      <h1 className="font-heading text-[28px] text-[#f6f0e4] sm:text-[34px]">Payment confirmed</h1>
      <p className="max-w-md font-sans text-[15px] leading-relaxed text-[#f6f0e4]/70">
        Thank you for booking your {serviceTitle.toLowerCase()}. Scheduling isn&apos;t configured on this site
        yet — we&apos;ll email you directly to arrange a time within 24 hours.
      </p>
    </ConfirmedShell>
  );
}

function ScheduleState({ customerName, customerEmail, serviceTitle }: { customerName: string; customerEmail: string; serviceTitle: string }) {
  if (!CALENDLY_URL) {
    return <CalendlyMissingState serviceTitle={serviceTitle} />;
  }

  return (
    <ConfirmedShell>
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[rgba(219,169,86,0.4)] bg-white/5">
        <CheckCircle2 className="h-6 w-6 text-[#dba956]" aria-hidden />
      </span>
      <h1 className="font-heading text-[28px] text-[#f6f0e4] sm:text-[34px]">Payment confirmed</h1>
      <p className="max-w-md font-sans text-[15px] leading-relaxed text-[#f6f0e4]/70">
        Thank you for booking your {serviceTitle.toLowerCase()}. Choose a date and time below to finish
        scheduling your session.
      </p>

      <FadeIn className="w-full">
        <div className="relative w-full overflow-hidden rounded-[20px] border border-[rgba(219,169,86,0.22)] bg-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_30px_60px_-20px_rgba(0,0,0,0.6)] sm:rounded-[28px]">
          <InlineWidget
            url={CALENDLY_URL}
            prefill={{ name: customerName, email: customerEmail }}
            styles={{ height: "min(700px, 85vh)", width: "100%" }}
            pageSettings={{ hideGdprBanner: true }}
          />
        </div>
      </FadeIn>
    </ConfirmedShell>
  );
}

function BookingConfirmedContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [state, setState] = React.useState<VerifyState>({ status: "loading" });

  React.useEffect(() => {
    if (!sessionId) return;
    let cancelled = false;
    setState({ status: "loading" });
    verifySession(sessionId).then((result) => {
      if (!cancelled) setState(result);
    });
    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  if (!sessionId) return <MissingSessionState />;
  if (state.status === "loading") return <LoadingState />;
  if (state.status === "error") return <ErrorState message={state.message} />;
  if (state.status === "unpaid") {
    return (
      <ErrorState message="This payment hasn't completed yet. If you completed checkout, please wait a moment and refresh." />
    );
  }

  return (
    <ScheduleState
      customerName={state.customerName}
      customerEmail={state.customerEmail}
      serviceTitle={state.serviceTitle}
    />
  );
}

export function BookingConfirmed() {
  return (
    <React.Suspense fallback={<LoadingState />}>
      <BookingConfirmedContent />
    </React.Suspense>
  );
}
