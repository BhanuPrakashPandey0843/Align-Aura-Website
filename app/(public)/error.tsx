"use client";

import { PageError } from "@/components/common/PageError";

// Applies to every route inside the (public) group unless a route
// segment defines its own error.tsx to override it. Error boundaries
// must be Client Components; `unstable_retry` is provided by Next.js.
export default function PublicError({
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
      title="This page hit a snag"
      description="Something went wrong loading this page. Please try again."
      onRetry={unstable_retry}
    />
  );
}
