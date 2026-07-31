"use client";

import * as React from "react";
import { useDisclosure } from "@/hooks/useDisclosure";
import { AdminDesktopSidebar } from "@/components/navigation/AdminDesktopSidebar";
import { AdminMobileSidebar } from "@/components/navigation/AdminMobileSidebar";
import { AdminHeader } from "@/components/navigation/AdminHeader";

// Composes the responsive admin shell (desktop sidebar + mobile drawer +
// top header) around whatever page content is passed in as children.
export function AdminShell({ children }: { children: React.ReactNode }) {
  const { isOpen, open, close } = useDisclosure();

  return (
    <div className="flex min-h-screen">
      <AdminDesktopSidebar />
      <AdminMobileSidebar isOpen={isOpen} onClose={close} />
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminHeader onMenuClick={open} />
        <main className="flex-1 px-4 py-8 md:px-8">{children}</main>
      </div>
    </div>
  );
}
