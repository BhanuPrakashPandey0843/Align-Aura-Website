"use client";

import * as React from "react";
import Link from "next/link";
import { Logo } from "@/components/common/Logo";
import { Container } from "@/components/common/Container";
import { DesktopNav } from "@/components/navigation/DesktopNav";
import { MobileNav } from "@/components/navigation/MobileNav";
import { AUTH_ROUTES } from "@/constants/routes";
import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full px-3 pt-3 sm:px-5 sm:pt-4">
      <Container
        className={cn(
          "rounded-[22px] border transition-all duration-500 ease-out",
          scrolled
            ? "border-border bg-background/75 shadow-[0_10px_34px_rgba(4,16,14,0.4)] backdrop-blur-xl"
            : "border-transparent bg-transparent shadow-none backdrop-blur-0"
        )}
      >
        <div className="flex h-[72px] items-center justify-between">
          <Logo size="md" />
          <DesktopNav />
          <div className="hidden items-center gap-3 md:flex">
            <Link href={AUTH_ROUTES.login} className={buttonVariants({ variant: "secondary", size: "sm" })}>
              Log In
            </Link>
          </div>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
