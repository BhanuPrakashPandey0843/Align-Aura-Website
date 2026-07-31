"use client";

import { PageError } from "@/components/common/PageError";

export default function AuthError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  if (process.env.NODE_ENV !== "production") {
    console.error(error);
  }

  return (
    <PageError
      title="Something went wrong"
      description="We couldn't load this page. Please try again."
      onRetry={unstable_retry}
    />
  );
}
