"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { PUBLIC_NAV_LINKS } from "@/constants/nav-links";
import { AUTH_ROUTES, PUBLIC_ROUTES } from "@/constants/routes";
import { useDisclosure } from "@/hooks/useDisclosure";
import { Drawer } from "@/components/ui/Drawer";
import { buttonVariants } from "@/components/ui/Button";

export function MobileNav() {
  const { isOpen, open, close } = useDisclosure();
  const pathname = usePathname();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Open menu"
        onClick={open}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary-light hover:text-primary-light"
      >
        <Menu className="h-5 w-5" aria-hidden />
      </button>

      <Drawer isOpen={isOpen} onClose={close} side="right" title="Menu">
        <button
          type="button"
          aria-label="Close menu"
          onClick={close}
          className="absolute right-6 top-6 flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary-light hover:text-primary-light"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
        <motion.nav
          aria-label="Mobile"
          className="mt-10 flex flex-col gap-1"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } } }}
        >
          {PUBLIC_NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href);
            return (
              <motion.div
                key={link.href}
                variants={{
                  hidden: { opacity: 0, x: 16 },
                  visible: { opacity: 1, x: 0 },
                }}
              >
                <Link
                  href={link.href}
                  onClick={close}
                  className={cn(
                    "block rounded-[14px] px-3 py-3 font-sans text-base font-medium transition-colors",
                    isActive ? "text-primary-light" : "text-foreground hover:text-primary-light"
                  )}
                >
                  {link.label}
                </Link>
              </motion.div>
            );
          })}
        </motion.nav>
        <div className="mt-8 flex flex-col gap-3 px-3">
          <Link
            href={PUBLIC_ROUTES.contact}
            onClick={close}
            className={buttonVariants({ variant: "primary", className: "w-full" })}
          >
            Book a Reading
          </Link>
          <Link
            href={AUTH_ROUTES.login}
            onClick={close}
            className={buttonVariants({ variant: "secondary", className: "w-full" })}
          >
            Log In
          </Link>
        </div>
      </Drawer>
    </div>
  );
}
