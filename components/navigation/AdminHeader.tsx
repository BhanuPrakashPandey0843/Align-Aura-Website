"use client";

import { Menu } from "lucide-react";
import { Container } from "@/components/common/Container";

export interface AdminHeaderProps {
  onMenuClick: () => void;
}

export function AdminHeader({ onMenuClick }: AdminHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between !max-w-none px-4 md:px-8">
        <button
          type="button"
          aria-label="Open menu"
          onClick={onMenuClick}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border md:hidden"
        >
          <Menu className="h-5 w-5" aria-hidden />
        </button>
        <div className="flex-1" />
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-sm font-semibold">
            AA
          </div>
        </div>
      </Container>
    </header>
  );
}
