"use client";

import { ErrorState } from "@/components/ui/ErrorState";
import { Container } from "@/components/common/Container";

export interface PageErrorProps {
  title?: string;
  description?: string;
  onRetry: () => void;
}

// Shared body for route-segment error.tsx boundaries. The route file
// itself still needs "use client" and to receive Next's `error` /
// `unstable_retry` props — this just keeps the rendered markup consistent.
export function PageError({ title, description, onRetry }: PageErrorProps) {
  return (
    <Container className="py-24">
      <ErrorState title={title} description={description} onRetry={onRetry} />
    </Container>
  );
}
