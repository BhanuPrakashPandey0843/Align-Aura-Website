"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { PUBLIC_NAV_LINKS } from "@/constants/nav-links";
import { SECTION_ORDER } from "@/constants/sections";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { SectionNavLink } from "@/components/navigation/SectionNavLink";

export function DesktopNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const activeSection = useScrollSpy(SECTION_ORDER);

  return (
    <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
      {PUBLIC_NAV_LINKS.map((link) => {
        const isActive = link.sectionId
          ? isHome && activeSection === link.sectionId
          : pathname?.startsWith(link.href);

        return (
          <SectionNavLink
            key={link.label}
            link={link}
            isActive={!!isActive}
            className={cn(
              "group relative whitespace-nowrap py-2 font-sans text-[12.5px] font-semibold uppercase tracking-[0.14em] transition-colors",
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
          </SectionNavLink>
        );
      })}
    </nav>
  );
}
