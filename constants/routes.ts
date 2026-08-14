// Centralized route paths. Import these instead of hardcoding strings so
// renaming a route only requires a change in one place.

export const PUBLIC_ROUTES = {
  home: "/",
  whoWeAre: "/who-we-are",
  whatWeOffer: "/what-we-offer",
  blog: "/blog",
  vedicWisdom: "/vedic-wisdom",
  contact: "/contact",
  vastuConsultation: "/vastu-consultation",
  numerologyReadings: "/numerology-readings",
  numeroVastuReading: "/numero-vastu-reading",
  privacyPolicy: "/privacy-policy",
  termsOfService: "/terms-of-service",
} as const;

export const AUTH_ROUTES = {
  login: "/login",
  signup: "/signup",
  forgotPassword: "/forgot-password",
} as const;

export const ADMIN_ROUTES = {
  dashboard: "/admin",
  blogList: "/admin/blog",
  blogCreate: "/admin/blog/create",
  blogEdit: (id: string) => `/admin/blog/${id}/edit`,
  blogPreview: (id: string) => `/admin/blog/${id}/preview`,
  bookingDashboard: "/admin/bookings",
  bookingList: "/admin/bookings/list",
  bookingCalendar: "/admin/bookings/calendar",
  bookingDetails: (id: string) => `/admin/bookings/${id}`,
} as const;
