"use client";

import * as React from "react";
import Link from "next/link";
import { Logo } from "@/components/common/Logo";
import { Container } from "@/components/common/Container";
import { DesktopNav } from "@/components/navigation/DesktopNav";
import { MobileNav } from "@/components/navigation/MobileNav";
import { TopBar } from "@/components/navigation/TopBar";
import { AUTH_ROUTES, PUBLIC_ROUTES } from "@/constants/routes";
import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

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

            {/* Actions - Right */}
            <div className="flex items-center justify-end gap-2 lg:gap-4">
              <Link
                href={AUTH_ROUTES.login}
                className="group relative hidden font-sans text-[14px] font-medium text-foreground/70 transition-all duration-300 hover:text-primary-light lg:inline-block"
              >
                <span>Log In</span>
                <span 
                  aria-hidden 
                  className="absolute -bottom-0.5 left-0 h-[2px] w-0 bg-primary-light transition-all duration-300 group-hover:w-full"
                />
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