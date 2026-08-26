import Link from "next/link";
import Image from "next/image";
import { PUBLIC_ROUTES } from "@/constants/routes";
import { SITE_NAME } from "@/constants/nav-links";
import logo from "@/assets/logo.png";
import { cn } from "@/lib/utils";

export interface LogoProps {
  className?: string;
  /** Visual size of the mark. "sm" for compact contexts (mobile drawer), "nav" for the main navbar, "lg"/"xl" for footer / loading screen. */
  size?: "sm" | "md" | "nav" | "lg" | "xl";
}

const SIZE_CLASSES: Record<NonNullable<LogoProps["size"]>, string> = {
  sm: "h-9 w-28",
  md: "h-12 w-36",
  nav: "h-16 w-52 sm:h-20 sm:w-64",
  lg: "h-20 w-56",
  xl: "h-24 w-64",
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
        sizes="(max-width: 640px) 210px, (max-width: 1024px) 260px, 260px"
        className="object-contain object-left"
      />
    </Link>
  );
}
