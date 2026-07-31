import { ADMIN_ROUTES } from "@/constants/routes";

export interface AdminNavItem {
  label: string;
  href: string;
  icon:
    | "layout-dashboard"
    | "newspaper"
    | "calendar-days"
    | "settings";
}

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  { label: "Dashboard", href: ADMIN_ROUTES.dashboard, icon: "layout-dashboard" },
  { label: "Blog", href: ADMIN_ROUTES.blogList, icon: "newspaper" },
  { label: "Bookings", href: ADMIN_ROUTES.bookingDashboard, icon: "calendar-days" },
];
