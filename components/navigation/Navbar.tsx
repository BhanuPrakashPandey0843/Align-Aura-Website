"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Logo } from "@/components/common/Logo";
import { Container } from "@/components/common/Container";
import { DesktopNav } from "@/components/navigation/DesktopNav";
import { MobileNav } from "@/components/navigation/MobileNav";
import { TopBar } from "@/components/navigation/TopBar";
import { PUBLIC_ROUTES } from "@/constants/routes";
import { SITE_NAME } from "@/constants/nav-links";
import { cn } from "@/lib/utils";
import markImage from "@/assets/align-removebg-preview.png";

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="sticky top-0 z-40 w-full">
      <TopBar />
      <header
        className={cn(
          "w-full border-b transition-all duration-500 ease-out",
          scrolled 
            ? "border-border bg-background/95 shadow-[var(--shadow-nav)] backdrop-blur-xl" 
            : "border-border/30 bg-background/80 backdrop-blur-md shadow-none"
        )}
      >
        <Container>
          <div className="grid h-20 items-center gap-4 sm:h-[88px] lg:grid-cols-3 lg:gap-6">
            {/* Logo - Left */}
            <div className="flex items-center justify-start">
              <Logo size="nav" />
            </div>

            {/* Desktop Navigation - Center */}
            <div className="hidden justify-self-center lg:block">
              <DesktopNav />
            </div>

            {/* Actions - Right (Login removed per client request; the
                Align Aura mark now occupies that space on desktop) */}
            <div className="flex items-center justify-end gap-2 lg:gap-4">
              <Link
                href={PUBLIC_ROUTES.home}
                aria-label={SITE_NAME}
                className="hidden opacity-90 transition-opacity duration-300 hover:opacity-100 lg:inline-flex"
              >
                <Image src={markImage} alt="" aria-hidden className="h-10 w-10 object-contain" />
              </Link>

              <div className="lg:hidden">
                <MobileNav />
              </div>
            </div>
          </div>
        </Container>
      </header>
    </div>
  );
}