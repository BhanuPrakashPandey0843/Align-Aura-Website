"use client";

import { PageError } from "@/components/common/PageError";

export default function AdminError({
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
      description="Something went wrong loading the admin panel. Please try again."
      onRetry={unstable_retry}
    />
  );
}
