"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { PUBLIC_NAV_LINKS } from "@/constants/nav-links";

export function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
      {PUBLIC_NAV_LINKS.map((link) => {
        const isActive =
          link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "group relative py-2 font-sans text-[15px] font-medium tracking-wide transition-colors",
              isActive ? "text-primary-light" : "text-foreground/80 hover:text-primary-light"
            )}
          >
            {link.label}
            <span
              aria-hidden
              className={cn(
                "absolute -bottom-0.5 left-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-primary-light to-accent transition-transform duration-300 ease-out group-hover:scale-x-100",
                isActive && "scale-x-100"
              )}
            />
          </Link>
        );
      })}
    </nav>
  );
}
