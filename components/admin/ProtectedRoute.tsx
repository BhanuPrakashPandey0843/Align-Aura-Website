import type { ReactNode } from "react";

// Placeholder for route protection. Currently a passthrough — wire this up
// once Firebase Auth (or another auth provider) is integrated, e.g. by
// reading the session in a Server Component and calling `redirect()` to
// /login when there's no authenticated admin user.
//
// Usage: wrap the content returned by `app/admin/layout.tsx` in this
// component once auth is ready.
export function ProtectedRoute({ children }: { children: ReactNode }) {
  // TODO: check session / auth state here and redirect unauthenticated
  // users to the login page.
  return <>{children}</>;
}
