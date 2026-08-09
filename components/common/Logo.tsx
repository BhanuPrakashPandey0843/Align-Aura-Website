import Link from "next/link";
import Image from "next/image";
import { PUBLIC_ROUTES } from "@/constants/routes";
import { SITE_NAME } from "@/constants/nav-links";
import logo from "@/assets/logo.png";
import { cn } from "@/lib/utils";

export interface LogoProps {
  className?: string;
  /** Visual size of the mark. "sm" for compact contexts (mobile drawer), "lg" for footer / loading screen. */
  size?: "sm" | "md" | "lg";
}

const SIZE_CLASSES: Record<NonNullable<LogoProps["size"]>, string> = {
  sm: "h-9 w-28",
  md: "h-12 w-36",
  lg: "h-20 w-56",
};

export function Logo({ className, size = "md" }: LogoProps) {
  return (
    <Link
      href={PUBLIC_ROUTES.home}
      aria-label={SITE_NAME}
      className={cn(
        "group relative inline-flex shrink-0 items-center transition-opacity hover:opacity-90",
        SIZE_CLASSES[size],
        className
      )}
    >
      <span
        aria-hidden
        className="absolute inset-0 -z-10 rounded-full bg-primary/20 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-60"
      />
      <Image
        src={logo}
        alt={SITE_NAME}
        fill
        priority
        sizes="(max-width: 768px) 140px, 220px"
        className="object-contain object-left"
      />
    </Link>
  );
}
