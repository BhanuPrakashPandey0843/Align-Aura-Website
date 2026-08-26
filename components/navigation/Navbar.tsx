"use client";

import * as React from "react";
import { Logo } from "@/components/common/Logo";
import { Container } from "@/components/common/Container";
import { DesktopNav } from "@/components/navigation/DesktopNav";
import { MobileNav } from "@/components/navigation/MobileNav";
import { TopBar } from "@/components/navigation/TopBar";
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
          <div className="grid min-h-24 grid-cols-2 items-center gap-4 py-2 sm:min-h-[104px] lg:grid-cols-3 lg:gap-6">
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