import Link from "next/link";
import { PUBLIC_ROUTES } from "@/constants/routes";
import { SITE_NAME } from "@/constants/nav-links";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href={PUBLIC_ROUTES.home}
      className={cn("text-lg font-semibold tracking-tight", className)}
    >
      {SITE_NAME}
    </Link>
  );
}
