import { PageLoading } from "@/components/common/PageLoading";

// Applies to every route inside the (public) group unless a route
// segment defines its own loading.tsx to override it.
export default function PublicLoading() {
  return <PageLoading label="Loading page…" />;
}
