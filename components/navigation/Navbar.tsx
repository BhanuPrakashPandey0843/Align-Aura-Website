import Link from "next/link";
import { Logo } from "@/components/common/Logo";
import { Container } from "@/components/common/Container";
import { DesktopNav } from "@/components/navigation/DesktopNav";
import { MobileNav } from "@/components/navigation/MobileNav";
import { AUTH_ROUTES } from "@/constants/routes";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <Container className="flex h-20 items-center justify-between">
        <Logo />
        <DesktopNav />
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href={AUTH_ROUTES.login}
            className="inline-flex h-10 items-center justify-center rounded-[14px] border border-primary px-5 font-sans text-sm font-semibold text-primary transition-colors hover:bg-primary/8"
          >
            Log In
          </Link>
        </div>
        <MobileNav />
      </Container>
    </header>
  );
}
