"use client";

import { X } from "lucide-react";
import { Drawer } from "@/components/ui/Drawer";
import { Logo } from "@/components/common/Logo";
import { AdminSidebarNav } from "@/components/navigation/AdminSidebarNav";

export interface AdminMobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

// Drawer-based sidebar shown below the md breakpoint, triggered from
// AdminHeader's menu button.
export function AdminMobileSidebar({ isOpen, onClose }: AdminMobileSidebarProps) {
  return (
    <Drawer isOpen={isOpen} onClose={onClose} side="left" title="">
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="absolute right-6 top-6 flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary-light hover:text-primary-light"
      >
        <X className="h-4 w-4" aria-hidden />
      </button>
      <div className="mb-8">
        <Logo size="sm" />
        <p className="mt-2 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
          Admin Console
        </p>
      </div>
      <AdminSidebarNav onNavigate={onClose} />
    </Drawer>
  );
}
