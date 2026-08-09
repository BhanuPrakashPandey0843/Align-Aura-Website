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
              "flex items-center gap-3 rounded-[12px] px-3 py-2.5 font-sans text-sm font-medium tracking-wide transition-all duration-200",
              isActive
                ? "bg-primary/12 text-primary-light shadow-[inset_0_0_0_1px_rgba(92,183,154,0.25)]"
                : "text-muted-foreground hover:bg-primary/[0.06] hover:text-foreground"
            )}
          >
            <Icon className={cn("h-4 w-4 shrink-0", isActive && "text-primary-light")} aria-hidden />
            {item.label}
            {isActive && (
              <span aria-hidden className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
