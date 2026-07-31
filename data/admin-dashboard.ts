import type { ActivityItem, StatCardData } from "@/types/common";

// Placeholder data for the admin dashboard. Replace with live service calls
// (e.g. Firestore reads) once the backend is wired in.

export const DASHBOARD_STATS: StatCardData[] = [
  { id: "posts", label: "Published Posts", value: "0", trend: "neutral" },
  { id: "bookings", label: "Upcoming Bookings", value: "0", trend: "neutral" },
  { id: "subscribers", label: "Newsletter Subscribers", value: "0", trend: "neutral" },
  { id: "views", label: "Site Visits (30d)", value: "0", trend: "neutral" },
];

export const RECENT_ACTIVITY: ActivityItem[] = [];

export const QUICK_ACTIONS = [
  { label: "New Blog Post", href: "/admin/blog/create" },
  { label: "View Bookings", href: "/admin/bookings/list" },
  { label: "Booking Calendar", href: "/admin/bookings/calendar" },
] as const;
