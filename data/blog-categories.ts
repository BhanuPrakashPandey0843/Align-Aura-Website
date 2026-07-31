import type { BlogCategory } from "@/types/blog";

// Placeholder categories. Move to Firestore once the blog module has a
// real backend.
export const BLOG_CATEGORIES: BlogCategory[] = [
  { id: "vedic-wisdom", name: "Vedic Wisdom", slug: "vedic-wisdom" },
  { id: "wellbeing", name: "Wellbeing", slug: "wellbeing" },
  { id: "rituals", name: "Rituals & Practices", slug: "rituals" },
  { id: "announcements", name: "Announcements", slug: "announcements" },
];
