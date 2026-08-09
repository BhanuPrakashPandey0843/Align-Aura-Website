"use client";

import { Menu, Bell } from "lucide-react";
import { Container } from "@/components/common/Container";

export interface AdminHeaderProps {
  onMenuClick: () => void;
}

export function AdminHeader({ onMenuClick }: AdminHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between !max-w-none px-4 md:px-8">
        <button
          type="button"
          aria-label="Open menu"
          onClick={onMenuClick}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary-light hover:text-primary-light md:hidden"
        >
          <Menu className="h-5 w-5" aria-hidden />
        </button>
        <div className="flex-1" />
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Notifications"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary-light hover:text-primary-light"
          >
            <Bell className="h-4 w-4" aria-hidden />
          </button>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--primary)_0%,var(--primary-light)_60%,var(--mint)_100%)] font-heading text-[13px] text-primary-foreground shadow-[var(--shadow-glow-aqua)]">
            AA
          </div>
        </div>
      </Container>
    </header>
  );
}
