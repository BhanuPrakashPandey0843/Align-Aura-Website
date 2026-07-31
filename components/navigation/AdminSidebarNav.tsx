"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Newspaper,
  CalendarDays,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { ADMIN_NAV_ITEMS, type AdminNavItem } from "@/constants/admin-nav";
import { cn } from "@/lib/utils";

const ICONS: Record<AdminNavItem["icon"], LucideIcon> = {
  "layout-dashboard": LayoutDashboard,
  newspaper: Newspaper,
  "calendar-days": CalendarDays,
  settings: Settings,
};

// Shared nav item list, rendered inside both the desktop sidebar and the
// mobile drawer sidebar so the two never drift out of sync.
export function AdminSidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Admin" className="flex flex-col gap-1">
      {ADMIN_NAV_ITEMS.map((item) => {
        const Icon = ICONS[item.icon];
        const isActive =
          item.href === "/admin" ? pathname === item.href : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              isActive
                ? "bg-foreground text-background"
                : "text-foreground/80 hover:bg-muted"
            )}
          >
            <Icon className="h-4 w-4" aria-hidden />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
