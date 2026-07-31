"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { PUBLIC_NAV_LINKS } from "@/constants/nav-links";
import { AUTH_ROUTES } from "@/constants/routes";
import { useDisclosure } from "@/hooks/useDisclosure";
import { Drawer } from "@/components/ui/Drawer";

export function MobileNav() {
  const { isOpen, open, close } = useDisclosure();

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="Open menu"
        onClick={open}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-border"
      >
        <Menu className="h-5 w-5" aria-hidden />
      </button>

      <Drawer isOpen={isOpen} onClose={close} side="right" title="Menu">
        <button
          type="button"
          aria-label="Close menu"
          onClick={close}
          className="absolute right-6 top-6 flex h-9 w-9 items-center justify-center rounded-full border border-border"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
        <nav aria-label="Mobile" className="mt-10 flex flex-col gap-6">
          {PUBLIC_NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={close}
              className="text-base font-medium"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mt-10 flex flex-col gap-3">
          <Link
            href={AUTH_ROUTES.login}
            onClick={close}
            className="inline-flex h-11 items-center justify-center rounded-full border border-border px-5 text-sm font-medium"
          >
            Log In
          </Link>
        </div>
      </Drawer>
    </div>
  );
}
