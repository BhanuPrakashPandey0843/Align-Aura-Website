"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import type { NavLink as NavLinkType } from "@/types/nav";
import { scrollToSection } from "@/lib/scrollToSection";

export interface SectionNavLinkProps {
  link: NavLinkType;
  isActive: boolean;
  className: string;
  onNavigate?: () => void;
  children: React.ReactNode;
}

/**
 * Renders one navbar item. If the link targets an in-page section
 * (`sectionId`) and we're already on the homepage, clicking it smoothly
 * scrolls instead of navigating. Otherwise it's a normal Next `Link` —
 * which also covers navigating back to "/#section" from another page
 * (e.g. from /contact) and the plain "Contact Us" route link.
 */
export function SectionNavLink({ link, isActive, className, onNavigate, children }: SectionNavLinkProps) {
  const pathname = usePathname();
  const lenis = useLenis();
  const isHome = pathname === "/";

  if (link.sectionId && isHome) {
    return (
      <a
        href={link.href}
        aria-current={isActive ? "page" : undefined}
        className={className}
        onClick={(e) => {
          e.preventDefault();
          scrollToSection(link.sectionId!, lenis);
          onNavigate?.();
        }}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={link.href} aria-current={isActive ? "page" : undefined} className={className} onClick={onNavigate}>
      {children}
    </Link>
  );
}
