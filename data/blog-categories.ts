import type { BlogCategory } from "@/types/blog";

// The six editorial pillars for the AlignAura Journal. Each maps to one
// of the hand-drawn line-art motifs in components/blog/ArticleCoverArt.tsx
// so every article gets on-brand "cover art" instead of stock photography.
export const BLOG_CATEGORIES: BlogCategory[] = [
  { id: "vastu", name: "Vastu", slug: "vastu" },
  { id: "numerology", name: "Numerology", slug: "numerology" },
  { id: "astrology", name: "Astrology", slug: "astrology" },
  { id: "energy-wellness", name: "Energy & Wellness", slug: "energy-wellness" },
  { id: "spirituality", name: "Spirituality", slug: "spirituality" },
  { id: "mindful-living", name: "Mindful Living", slug: "mindful-living" },
];

export function getCategoryBySlug(slug: string): BlogCategory | undefined {
  return BLOG_CATEGORIES.find((category) => category.slug === slug);
}
